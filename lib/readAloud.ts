const BLOCKS = 'h1, h2, h3, p, li, dt, dd, summary, figcaption, label, img[alt]:not([alt=""])';

const voiceFor = (lang: string) => {
  // Some systems still use the old code "iw" for Hebrew.
  const codes = lang === 'he' ? ['he', 'iw'] : [lang];
  return speechSynthesis.getVoices().find((voice) => codes.includes(voice.lang.slice(0, 2).toLowerCase()));
};

export const canRead = (lang: string) => {
  if (!('speechSynthesis' in window)) return false;
  // The list loads late in some browsers. An empty list says nothing yet.
  return speechSynthesis.getVoices().length === 0 || Boolean(voiceFor(lang));
};

const textOf = (el: Element) => (el instanceof HTMLImageElement ? el.alt : (el as HTMLElement).innerText).trim();

/** What is on the page from the current scroll position down, in reading order. At the end of the page, all of it. */
const blocksFromHere = () => {
  const blocks = [...document.querySelectorAll(`main :is(${BLOCKS})`)].filter(
    (el) => !el.closest('[aria-hidden="true"], [inert]') && !el.querySelector(BLOCKS) && el.checkVisibility() && textOf(el),
  );
  const below = blocks.filter((el) => el.getBoundingClientRect().bottom > 0);
  return below.length > 0 ? below : blocks;
};

type Item = { text: string; lang: string; el?: Element };
let queue: Item[] = [];
let position = 0;
let finish = () => {};
/** Every start, pause and stop opens a new run, so late events of an old one are ignored. */
let run = 0;

const unmark = () => document.querySelector('[data-reading]')?.removeAttribute('data-reading');

const silence = () => {
  run += 1;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
};

const speakNext = () => {
  unmark();
  const item = queue[position];
  if (!item) {
    finish();
    return;
  }
  const mine = run;
  item.el?.setAttribute('data-reading', '');
  item.el?.scrollIntoView({ block: 'center' });
  const utterance = new SpeechSynthesisUtterance(item.text);
  utterance.lang = item.lang === 'he' ? 'he-IL' : 'en-US';
  utterance.voice = voiceFor(item.lang) ?? null;
  utterance.onend = () => {
    if (run !== mine) return;
    position += 1;
    speakNext();
  };
  utterance.onerror = () => {
    if (run !== mine) return;
    stopReading();
    finish();
  };
  speechSynthesis.speak(utterance);
};

/** Reads the selected text, or the page from here on. */
export const startReading = (selection: string, onEnd: () => void) => {
  silence();
  const pageLang = document.documentElement.lang;
  queue = selection
    ? [{ text: selection, lang: pageLang }]
    : blocksFromHere().map((el) => ({
        text: textOf(el),
        lang: el.closest('[lang]')?.getAttribute('lang') ?? pageLang,
        el,
      }));
  position = 0;
  finish = onEnd;
  speakNext();
};

// The browser's own pause ends the reading on Android. This one starts the paragraph again instead.
export const pauseReading = silence;
export const resumeReading = speakNext;

export const stopReading = () => {
  silence();
  unmark();
};

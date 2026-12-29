import dynamic from 'next/dynamic';
import Link from 'next/link';
import { type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import HeroShow, { type Show } from './HeroShow';
import MagicKey, { type Magic } from './MagicKey';
import styles from './TypingHero.module.css';
import { hasOption } from '@/lib/a11y';
import { rainConfetti } from '@/lib/confetti';
import { useLang, useT } from '@/lib/i18n';
import { fingerOf, HANDS, keyOf, ROWS, type Side, SPACE } from '@/lib/keyboard';

// The drawing board is loaded only for whoever opens it.
const Doodle = dynamic(() => import('./Doodle'), { ssr: false });

const TYPE_MS = 75;
const DELETE_MS = 26;
const HOLD_MS = 480;
const LEAD_STEP = 3;
const LEAD_MS = 24;
const LENS_STEP = 40;
/** How much the magnifying glass enlarges the code. */
const ZOOM = 1.25;
const SIDES = ['left', 'right'] as const satisfies readonly Side[];

type Phase = 'typing' | 'done';
type Spot = { x: number; y: number };
/** Over a window the glass shows the code behind it. Anywhere else it shows one of the secrets. */
type Lens = Spot & { zone: number | 'code'; monitor: Spot; words: Spot };

const isCalm = () => hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The opening: paper hands type on the screen what Web Witch does, delete, and stop at the title.
 * Then seven picture keys wake up, each with an effect of its own.
 * The real heading and text are always in the page. The typed copy is decoration.
 */
export default function TypingHero() {
  const lang = useLang();
  const { home } = useT();
  const title = home.title.join('\n');
  const [phase, setPhase] = useState<Phase>('typing');
  const [text, setText] = useState('');
  const [lead, setLead] = useState(0);
  const [lens, setLens] = useState<Lens | null>(null);
  /** The mouse is over a button or outside, so the glass steps aside. */
  const [away, setAway] = useState(false);
  /** The drawing board took the place of the typed text. Once opened it stays, so the drawing is kept. */
  const [board, setBoard] = useState<'never' | 'open' | 'closed'>('never');
  /** One key leads. The others get up after the first press. */
  const [woken, setWoken] = useState(false);
  const [show, setShow] = useState<Show | null>(null);
  /** The rocket took the gravity with it, until Ctrl+Z. */
  const [floating, setFloating] = useState(false);
  const [note, setNote] = useState('');
  const [offer, setOffer] = useState<keyof typeof home.offers | null>(null);

  const root = useRef<HTMLElement>(null);
  const keyboard = useRef<HTMLDivElement>(null);
  const hands = useRef<Partial<Record<Side, HTMLImageElement | null>>>({});
  const monitor = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const byMouse = useRef(false);
  const paper = useRef<HTMLCanvasElement>(null);
  const stopRain = useRef<(() => void) | null>(null);
  /** Every new run of the typing cancels the one before it. */
  const turn = useRef(0);

  const keyElement = (key: string) => keyboard.current!.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"]`)!;

  /** Puts one fingertip on a key. */
  const reach = (side: Side, finger: number, key: string, lower = 0) => {
    const hand = hands.current[side];
    if (!hand) return;
    const { tips } = HANDS[side];
    const el = keyElement(key);
    const x = el.offsetLeft + el.offsetWidth / 2 - tips[finger][0] * hand.offsetWidth;
    const y = el.offsetTop + el.offsetHeight * 0.6 - tips[finger][1] * hand.offsetHeight;
    hand.style.transform = `translate(${x}px, ${y + lower * keyboard.current!.offsetHeight}px)`;
  };
  const rest = (lower: number) => {
    keyboard.current?.querySelectorAll('[data-down]').forEach((el) => el.removeAttribute('data-down'));
    SIDES.forEach((side) => reach(side, 2, side === 'left' ? 'd' : 'k', lower));
  };
  const press = (key: string) => {
    keyboard.current!.querySelectorAll('[data-down]').forEach((el) => el.removeAttribute('data-down'));
    keyElement(key).setAttribute('data-down', '');
    const { side, finger } = fingerOf(key);
    reach(side, finger, key);
  };

  const finish = () => {
    turn.current++;
    setText(title);
    setLead(home.lead.length);
    setPhase('done');
    rest(0.42);
  };

  const type = async (phrases: string[]) => {
    const mine = ++turn.current;
    /** False once another run has started. */
    const wait = async (ms: number) => {
      await new Promise((resolve) => setTimeout(resolve, ms));
      return turn.current === mine;
    };
    setPhase('typing');
    setText('');
    setLead(0);
    rest(0);
    let now = '';
    if (!(await wait(HOLD_MS))) return;
    for (const phrase of [...phrases, title]) {
      while (!phrase.startsWith(now)) {
        now = now.slice(0, -1);
        setText(now);
        if (!(await wait(DELETE_MS))) return;
      }
      while (now !== phrase) {
        const letter = phrase[now.length];
        now += letter;
        press(keyOf(letter));
        setText(now);
        if (!(await wait(TYPE_MS * (0.7 + Math.random() * 0.6)))) return;
      }
      if (!(await wait(HOLD_MS))) return;
    }
    for (let n = 0; n < home.lead.length; n += LEAD_STEP) {
      setLead(n);
      // The keys follow slower than the letters, or they would only flicker.
      if (n % (LEAD_STEP * 3) === 0) press(keyOf(home.lead[n]));
      if (!(await wait(LEAD_MS))) return;
    }
    finish();
  };

  const replay = () => {
    setOffer(null);
    setNote('');
    setFloating(false);
    type(home.phrases);
  };

  useEffect(() => {
    // One frame later, when the sizes of the keys are known.
    const frame = requestAnimationFrame(() => (isCalm() ? finish() : type(home.phrases)));
    const onResize = () => rest(0.42);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      // Cancels the typing, whichever run it is by now.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      turn.current++;
      stopRain.current?.();
    };
    // Runs once. The language changes only with a full load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On a phone the floating buttons step aside while the keyboard or the drawing board is under them.
  useEffect(() => {
    const under = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (isIntersecting ? under.add(target) : under.delete(target)));
        root.current?.toggleAttribute('data-under-tools', under.size > 0);
      },
      // The lowest part of the screen, where the buttons are.
      { rootMargin: '-80% 0px 0px' },
    );
    [monitor, keyboard].forEach(({ current }) => observer.observe(current!));
    return () => observer.disconnect();
  }, []);

  const rain = () => {
    if (isCalm()) return;
    const el = paper.current!;
    stopRain.current?.();
    el.hidden = false;
    stopRain.current = rainConfetti(el, () => {
      el.hidden = true;
    });
  };

  const moveLens = (spot: Spot) => {
    const { clientWidth, clientHeight } = root.current!;
    const x = Math.max(0, Math.min(clientWidth, spot.x));
    const y = Math.max(0, Math.min(clientHeight, spot.y));
    const [screen, card] = [monitor.current!, words.current!];
    const within = (el: HTMLElement): Spot => ({ x: x - el.offsetLeft, y: y - el.offsetTop });
    const isOver = (el: HTMLElement) => {
      const at = within(el);
      return at.x > 0 && at.y > 0 && at.x < el.offsetWidth && at.y < el.offsetHeight;
    };
    // Around the keyboard: three columns and two rows, each with a secret of its own.
    const top = screen.offsetTop + screen.offsetHeight;
    const bottom = card.offsetTop > top ? card.offsetTop : clientHeight;
    const secret = Math.min(2, Math.floor((x / clientWidth) * 3)) + (y > (top + bottom) / 2 ? 3 : 0);
    const zone = isOver(screen) || isOver(card) ? 'code' : secret;
    setLens({ x, y, zone, monitor: within(screen), words: within(card) });
  };
  const putDown = () => {
    setLens(null);
    setAway(false);
  };
  const isLensOn = Boolean(lens);
  useEffect(() => {
    if (!isLensOn) return;
    const onEscape = (event: globalThis.KeyboardEvent) => event.key === 'Escape' && putDown();
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [isLensOn]);

  /** The screen turns into the drawing board and the keyboard shrinks, or the other way round. */
  const showBoard = (open: boolean) => {
    const swap = () => {
      flushSync(() => setBoard(open ? 'open' : 'closed'));
      if (!open) rest(0.42);
      root.current!.scrollIntoView({ block: 'start', behavior: 'instant' });
      root.current!.querySelector<HTMLElement>(open ? '[data-back]' : '[data-name="paint"]')!.focus({ preventScroll: true });
    };
    if (isCalm() || !document.startViewTransition) swap();
    else document.startViewTransition(swap);
  };

  /** Takes back whatever the other keys did, and types the title again. */
  const undo = () => {
    stopRain.current?.();
    paper.current!.hidden = true;
    setShow(null);
    setFloating(false);
    if (!isCalm()) type([]);
  };

  const onPress = (key: Magic) => {
    if (phase === 'typing') finish();
    setWoken(true);
    setOffer(null);
    setNote('');
    if (key !== 'lens') putDown();
    if (key === 'lens') {
      const { offsetTop, offsetHeight } = monitor.current!;
      if (lens) putDown();
      else moveLens({ x: root.current!.clientWidth / 2, y: offsetTop + offsetHeight * 0.55 });
    }
    if (key === 'paint') {
      stopRain.current?.();
      paper.current!.hidden = true;
      setShow(null);
      setFloating(false);
      showBoard(true);
    }
    if (key === 'confetti') {
      rain();
      setNote(home.confettiDone);
    }
    if (key === 'control') {
      undo();
      setNote(home.undone);
    }
    if (key === 'escape' || key === 'mail') {
      setOffer(key);
      if (!isCalm()) setShow(key);
    }
    if (key === 'space') {
      setFloating(true);
      setNote(home.floating);
      if (!isCalm()) setShow(key);
    }
  };

  const spotOf = (event: { clientX: number; clientY: number }): Spot => {
    const box = root.current!.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const onMove = (event: PointerEvent) => {
    byMouse.current = event.pointerType === 'mouse';
    if (!lens) return;
    moveLens(spotOf(event));
    setAway(byMouse.current && Boolean((event.target as Element).closest('a, button')));
  };
  /** With a mouse the glass covers the cursor, so a click anywhere puts it down. */
  const onClick = (event: MouseEvent) => {
    if (lens && byMouse.current && !(event.target as Element).closest('a, button')) putDown();
  };
  const onKey = (event: KeyboardEvent) => {
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!way || !lens) return;
    event.preventDefault();
    moveLens({ x: lens.x + way[0] * LENS_STEP, y: lens.y + way[1] * LENS_STEP });
  };

  const lines = text.split('\n');
  const done = phase === 'done';
  const drawing = board === 'open';
  const secret = lens && lens.zone !== 'code' ? home.secrets[lens.zone] : null;
  return (
    <section
      ref={root}
      className={styles.hero}
      data-phase={phase}
      data-lens={isLensOn && !away}
      data-board={drawing}
      onPointerMove={onMove}
      onPointerDown={onMove}
      onPointerLeave={() => setAway(byMouse.current)}
      onClick={onClick}
      onKeyDown={onKey}
    >
      <div ref={monitor} className={styles.monitor}>
        <div className={styles.bar}>
          <span aria-hidden='true' />
          {drawing ? (
            <button type='button' data-back onClick={() => showBoard(false)}>
              {home.toKeyboard}
            </button>
          ) : (
            <button type='button' onClick={done ? replay : finish}>
              {done ? home.again : home.skip}
            </button>
          )}
        </div>
        <div className={styles.screen}>
          <h1 className='srOnly'>
            {home.topic}. {home.title.join(' ')}
          </h1>
          <p className='srOnly'>{home.lead}</p>
          <p className={styles.topic} aria-hidden='true'>
            {home.topic}
          </p>
          <div className={styles.typed} aria-hidden='true' data-wide={text.startsWith('W')}>
            {[0, 1].map((line) => (
              <div key={line}>
                {floating
                  ? [...(lines[line] ?? '')].map((letter, i) => (
                      <span
                        key={i}
                        className={styles.letter}
                        style={{ '--i': i, '--way': ((i * 7 + line * 3 + 1) % 5) - 2 } as CSSProperties}
                      >
                        {letter}
                      </span>
                    ))
                  : lines[line]}
                {line === lines.length - 1 && !floating && (!lead || done) && <i className={styles.caret} />}
              </div>
            ))}
          </div>
          {board !== 'never' && (
            <div className={styles.board} hidden={!drawing}>
              <Doodle />
            </div>
          )}
        </div>
      </div>
      <div ref={words} className={styles.words}>
        <p className={styles.lead} aria-hidden='true'>
          {/* The whole text keeps its place, so nothing moves while it is typed. */}
          {home.lead.slice(0, lead)}
          <span>{home.lead.slice(lead)}</span>
        </p>
        <div className={styles.actions}>
          <Link href={`/${lang}/contact`} className={`${styles.cta} pressable`}>
            {home.cta}
          </Link>
          <Link href={`/${lang}/projects`} className={`${styles.second} pressable`}>
            {home.work}
          </Link>
        </div>
      </div>
      <p className={styles.hint} role='status'>
        {lens || drawing ? (
          <button type='button' onClick={() => (drawing ? showBoard(false) : putDown())}>
            {drawing ? home.toKeyboard : home.putDown}
            {lens && (
              <svg viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M5 5l14 14M19 5 5 19' />
              </svg>
            )}
          </button>
        ) : offer ? (
          <Link href={`/${lang}/${home.offers[offer].page}`}>{home.offers[offer].text}</Link>
        ) : (
          note || (done && (woken ? home.more : home.hint))
        )}
      </p>
      <div ref={keyboard} className={styles.keyboard} dir='ltr' data-awake={done && (woken ? 'all' : 'first')} inert={drawing}>
        <div className={styles.top}>
          <MagicKey name='escape' onPress={onPress} />
          <MagicKey name='confetti' onPress={onPress} />
          <MagicKey name='lens' pressed={Boolean(lens)} onPress={onPress} />
          <MagicKey name='mail' onPress={onPress} />
        </div>
        <div className={styles.keys} aria-hidden='true'>
          {ROWS.flat().map(([latin, hebrew]) => (
            <span key={latin} data-key={latin}>
              {latin}
              <b>{hebrew}</b>
            </span>
          ))}
        </div>
        <div className={styles.bottom}>
          <MagicKey name='control' onPress={onPress} />
          <span data-key={SPACE}>
            <MagicKey name='space' onPress={onPress} />
          </span>
          <MagicKey name='paint' onPress={onPress} />
        </div>
        {SIDES.map((side) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={side}
            ref={(el) => {
              hands.current[side] = el;
            }}
            className={styles.hand}
            src={HANDS[side].src}
            width={HANDS[side].width}
            height={HANDS[side].height}
            alt=''
            draggable={false}
          />
        ))}
        {show && <HeroShow key={show} show={show} onEnd={() => setShow(null)} />}
      </div>
      {/* The small keyboard is one large way back. The two buttons with text are for everyone else. */}
      {drawing && <button type='button' className={styles.small} tabIndex={-1} aria-hidden='true' onClick={() => showBoard(false)} />}
      {lens && !away && (
        <>
          <Code at={lens} title={home.title} />
          <div className={styles.lens} style={{ left: lens.x, top: lens.y }} data-clear={!secret} aria-hidden='true'>
            {secret && <span key={lens.zone}>{secret}</span>}
          </div>
        </>
      )}
      <p role='status' className='srOnly'>
        {lens && (secret ?? home.behind)}
      </p>
      <canvas ref={paper} className={styles.confetti} aria-hidden='true' hidden />
    </section>
  );
}

const SOURCE = `const site = await dream({ vibe: 'yours' });
site.colors = ['#ffcc00', '#4b116f', '#1d1d1d'];
site.on('visit', (client) => client.feel('at home'));
if (site.looksLike(template)) startOver();
while (!wow) site.polish();
for (const idea of yourIdeas) site.add(magic(idea));
export default site.toCode();
// made by hand, with a broom
`.repeat(3);

/**
 * The code behind the screen: the same windows, laid out again in the same places, enlarged and cut to the glass.
 * Decoration only.
 */
function Code({ at, title }: { at: Lens; title: string[] }) {
  const { home } = useT();
  const cut = ({ x, y }: Spot): CSSProperties => ({
    transform: `scale(${ZOOM})`,
    transformOrigin: `${x}px ${y}px`,
    clipPath: `circle(calc(var(--glass) / ${2 * ZOOM}) at ${x}px ${y}px)`,
  });
  return (
    <>
      <div className={`${styles.monitor} ${styles.code}`} style={cut(at.monitor)} aria-hidden='true'>
        <div className={styles.bar}>
          <span />
          <em>{`<!-- ${home.secrets[0]} -->`}</em>
        </div>
        <div className={styles.screen}>
          <pre className={styles.source} dir='ltr'>
            {SOURCE}
          </pre>
          <p className={styles.topic}>
            <Tag>{'<h1>'}</Tag> {home.topic}
          </p>
          <div className={styles.typed}>
            {title.map((line, i) => (
              <div key={line}>
                {line}
                {i === title.length - 1 && <Tag>{'</h1>'}</Tag>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={`${styles.words} ${styles.code}`} style={cut(at.words)} aria-hidden='true'>
        <p className={styles.lead}>
          <Tag>{'<p>'}</Tag>
          {home.lead}
          <Tag>{'</p>'}</Tag>
        </p>
        <div className={styles.actions}>
          <b className={styles.cta}>
            <Tag>{'<a>'}</Tag>
            {home.cta}
          </b>
          <b className={styles.second}>
            <Tag>{'<a>'}</Tag>
            {home.work}
          </b>
        </div>
      </div>
    </>
  );
}

const Tag = ({ children }: { children: string }) => (
  <i className={styles.tag} dir='ltr'>
    {children}
  </i>
);

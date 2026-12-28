import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './HiddenSign.module.css';
import SignPicture from './SignPicture';
import { hasOption } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';
import { collectSign, foundSigns, hintOnce, type Sign, SIGNS, SIGNS_ON, useCollected } from '@/lib/signs';

/** Seconds on a page, with its tab open, before an arrow points at its sign. */
const PATIENCE = 25;

/** Where the sign is when the arrow is out. Busy: a way to contact Julia is where the note would be. */
type Place = 'here' | 'above' | 'below' | 'busy';

/** One secret sign at the side of a page. It glows when it comes into sight, and a press collects it. */
export default function HiddenSign({ sign }: { sign: Sign }) {
  return SIGNS_ON ? <Shown sign={sign} /> : null;
}

function Shown({ sign }: { sign: Sign }) {
  const lang = useLang();
  const { signs: t } = useT();
  const collected = useCollected();
  const drawn = foundSigns.useValue().includes(sign);
  const mine = collected.includes(sign);
  const box = useRef<HTMLParagraphElement>(null);
  const [glows, setGlows] = useState(false);
  const [hint, setHint] = useState(false);
  const [place, setPlace] = useState<Place>('here');

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setGlows(entry.isIntersecting), { threshold: 0.9 });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mine) return;
    let seconds = 0;
    const clock = window.setInterval(() => {
      if (document.hidden || ++seconds < PATIENCE) return;
      window.clearInterval(clock);
      if (hintOnce(sign)) setHint(true);
    }, 1000);
    return () => window.clearInterval(clock);
  }, [mine, sign]);

  // The note at the edge of the screen is there only until the sign was seen with its arrow.
  useEffect(() => {
    if (!hint || mine) return;
    const stop = () => {
      window.removeEventListener('scroll', look);
      window.removeEventListener('resize', look);
    };
    const look = () => {
      const { top, bottom } = box.current!.getBoundingClientRect();
      const height = window.innerHeight;
      if (top >= 0 && bottom <= height) {
        setPlace('here');
        return stop();
      }
      const busy = [...document.querySelectorAll('a[href$="/contact"], main .button, main iframe')].some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.height > 0 && rect.bottom > height * 0.6 && rect.top < height;
      });
      setPlace(busy ? 'busy' : top < 0 ? 'above' : 'below');
    };
    look();
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', look);
    return stop;
  }, [hint, mine]);

  const goToSign = () => {
    const calm = hasOption('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.current!.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    box.current!.querySelector('button')?.focus({ preventScroll: true });
  };

  const collect = () => {
    collectSign(sign);
    // The button turns into a link, and the focus stays with it.
    requestAnimationFrame(() => box.current?.querySelector('a')?.focus({ preventScroll: true }));
  };

  const all = collected.length === SIGNS.length;
  return (
    <>
      <p ref={box} className={styles.hidden} data-glows={glows} data-hint={hint && !mine} data-mine={mine}>
        {mine ? (
          <Link href={`/${lang}/play`}>
            <span className={styles.sign}>
              <SignPicture sign={sign} />
            </span>
            <span className={styles.text}>
              <span className='srOnly'>{t.names[sign]}. </span>
              {(drawn ? t.drawn : all ? t.collectedAll : t.collected).replace('{n}', String(collected.length))}
            </span>
          </Link>
        ) : (
          <button type='button' onClick={collect}>
            <span className={styles.sign}>
              <SignPicture sign={sign} />
            </span>
            <svg className={styles.arrow} viewBox='0 0 64 32' aria-hidden='true'>
              <path d='M61 7C44 27 24 28 5 17M17 11 4 16.5l7 12' />
            </svg>
            <span className={styles.text}>
              <span className='srOnly'>
                {t.secret}: {t.names[sign]}.{' '}
              </span>
              {t.collect}
            </span>
          </button>
        )}
      </p>
      {hint && !mine && (place === 'above' || place === 'below') && (
        <div className={styles.note}>
          <button type='button' onClick={goToSign}>
            <svg viewBox='0 0 24 24' aria-hidden='true' data-place={place}>
              <path d='M12 3v17M5 13l7 7 7-7' />
            </svg>
            {t.hint}
          </button>
          <button type='button' className={styles.close} aria-label={t.hintClose} onClick={() => setHint(false)}>
            <svg viewBox='0 0 12 12' aria-hidden='true'>
              <path d='M2 2l8 8M10 2l-8 8' />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}

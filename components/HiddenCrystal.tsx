import Link from 'next/link';
import { type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import Crystal from './Crystal';
import styles from './HiddenCrystal.module.css';
import { collect, CRYSTALS, CRYSTALS_ON, type CrystalName, hintOnce, isCalm, useCollected } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';

/** Seconds on a page, with its tab open, before an arrow points at its crystal. */
const PATIENCE = 25;

/** Where the crystal is when the arrow is out. Busy: a way to contact Julia is where the note would be. */
type Place = 'here' | 'above' | 'below' | 'busy';

/** One crystal at the side of a page. Under the mouse, or after a tap, it flies into its slot in the header. */
export default function HiddenCrystal({ name }: { name: CrystalName }) {
  return CRYSTALS_ON ? <Shown name={name} /> : null;
}

function Shown({ name }: { name: CrystalName }) {
  const lang = useLang();
  const { crystals: t } = useT();
  const collected = useCollected();
  const mine = collected.includes(name);
  const box = useRef<HTMLParagraphElement>(null);
  const [glows, setGlows] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [hint, setHint] = useState(false);
  const [place, setPlace] = useState<Place>('here');
  const waits = !mine && !leaving;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setGlows(entry.isIntersecting), { threshold: 0.9 });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!waits) return;
    let seconds = 0;
    const clock = window.setInterval(() => {
      if (document.hidden || ++seconds < PATIENCE) return;
      window.clearInterval(clock);
      if (hintOnce(name)) setHint(true);
    }, 1000);
    return () => window.clearInterval(clock);
  }, [waits, name]);

  // The note at the edge of the screen is there only until the crystal was seen with its arrow.
  useEffect(() => {
    if (!hint || !waits) return;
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
  }, [hint, waits]);

  const goToCrystal = () => {
    box.current!.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' });
    box.current!.querySelector('button')?.focus({ preventScroll: true });
  };

  const take = ({ currentTarget }: MouseEvent<HTMLButtonElement> | PointerEvent<HTMLButtonElement>) => {
    if (!waits) return;
    setLeaving(true);
    // The button is about to go, so the focus moves to the line that takes its place.
    if (document.activeElement === currentTarget) box.current!.focus({ preventScroll: true });
    collect(name, currentTarget.querySelector('svg')!);
  };

  return (
    <>
      <p ref={box} tabIndex={-1} className={styles.hidden} data-glows={glows && waits} data-hint={hint && waits}>
        {mine ? (
          <span className={styles.text}>
            {collected.length === CRYSTALS.length ? (
              <Link href={`/${lang}/contact#gift`}>{t.full}</Link>
            ) : (
              t.count.replace('{n}', String(collected.length))
            )}
          </span>
        ) : (
          <button
            type='button'
            aria-disabled={leaving}
            onPointerEnter={(event) => event.pointerType === 'mouse' && take(event)}
            onClick={take}
          >
            <span className={styles.crystal}>
              <Crystal name={name} />
            </span>
            <svg className={styles.arrow} viewBox='0 0 64 32' aria-hidden='true'>
              <path d='M61 7C44 27 24 28 5 17M17 11 4 16.5l7 12' />
            </svg>
            <span className={`${styles.text} ${styles.ask}`}>
              <span className='srOnly'>
                {t.secret}: {t.names[name]}.{' '}
              </span>
              {t.collect}
            </span>
          </button>
        )}
      </p>
      {hint && waits && (place === 'above' || place === 'below') && (
        <div className={styles.note}>
          <button type='button' onClick={goToCrystal}>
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

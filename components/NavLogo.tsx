import Link from 'next/link';
import { type FocusEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import styles from './NavLogo.module.css';
import { useLang } from '@/lib/i18n';

const PARTS = '/images/logo-parts.svg';
/** The logo opens once by itself on the first page of a visit, because a touch screen has no hover. */
const INTRO_AT = 700;
const INTRO_MS = 2600;

/**
 * The short logo in the header. Its brackets open like an automatic door and show the long logo,
 * and the broom wags like a dog's tail. The parts are cut from public/images/logo-long.svg.
 */
export default function NavLogo() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const timers = useRef<number[]>([]);

  const stopIntro = () => timers.current.forEach(clearTimeout);
  const change = (next: boolean) => {
    stopIntro();
    setOpen(next);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem('logo')) return;
      sessionStorage.setItem('logo', 'shown');
    } catch {
      // Storage can be blocked. The logo then opens on every full page load.
    }
    timers.current = [window.setTimeout(() => setOpen(true), INTRO_AT), window.setTimeout(() => setOpen(false), INTRO_AT + INTRO_MS)];
    return stopIntro;
  }, []);

  return (
    <Link
      href={`/${lang}/home`}
      className={styles.brand}
      aria-label='Web Witch'
      data-open={open || undefined}
      onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && change(true)}
      onPointerLeave={(event: PointerEvent) => event.pointerType === 'mouse' && change(false)}
      onFocus={(event: FocusEvent<HTMLElement>) => event.currentTarget.matches(':focus-visible') && change(true)}
      onBlur={() => change(false)}
    >
      <span className={styles.hit} />
      <svg viewBox='0 0 1798.8 544.2' className={styles.logo} aria-hidden='true'>
        <g className={styles.all}>
          <g className={styles.letters}>
            <use href={`${PARTS}#letters`} />
          </g>
          <use href={`${PARTS}#open`} className={styles.left} />
          <use href={`${PARTS}#close`} className={styles.right} />
          <use href={`${PARTS}#broom`} className={styles.broom} />
        </g>
      </svg>
    </Link>
  );
}

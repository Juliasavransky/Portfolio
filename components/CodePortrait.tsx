import Image from 'next/image';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import styles from './CodePortrait.module.css';
import { useT } from '@/lib/i18n';

/** On a touch screen the lens stands above the finger, and stays for a moment after it. */
const ABOVE_FINGER = 70;
const LINGER_MS = 1500;

/**
 * Julia's photo, with a lens that shows the same photo drawn in code (scripts/code-portrait.mjs).
 * The lens follows the cursor or a finger. It passes once by itself, and a button shows the whole drawing.
 */
export default function CodePortrait() {
  const { about: t } = useT();
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [pass, setPass] = useState(false);
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        watcher.disconnect();
        setPass(true);
      },
      { threshold: 0.7 },
    );
    watcher.observe(box.current!);
    return () => {
      watcher.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const follow = ({ clientX, clientY, pointerType, currentTarget }: PointerEvent<HTMLElement>) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    clearTimeout(timer.current);
    currentTarget.style.setProperty('--lens-x', `${clientX - left}px`);
    currentTarget.style.setProperty('--lens-y', `${clientY - top - (pointerType === 'mouse' ? 0 : ABOVE_FINGER)}px`);
    setPass(false);
    setActive(true);
  };
  const leave = ({ pointerType }: PointerEvent) => {
    clearTimeout(timer.current);
    if (pointerType === 'mouse') setActive(false);
    else timer.current = window.setTimeout(() => setActive(false), LINGER_MS);
  };

  return (
    <div className={styles.portrait}>
      <div className={styles.frame}>
        <div
          ref={box}
          className={styles.photo}
          data-pass={pass || undefined}
          data-active={active || undefined}
          data-open={open || undefined}
          onAnimationEnd={() => setPass(false)}
          onPointerEnter={follow}
          onPointerDown={follow}
          onPointerMove={follow}
          onPointerLeave={leave}
          onPointerCancel={leave}
        >
          <Image src='/images/myProfile.jpg' alt={t.photoAlt} width={408} height={428} priority draggable={false} />
          <Image src='/images/myProfileCode.webp' alt='' width={408} height={428} className={styles.code} draggable={false} />
          <span className={styles.ring} />
        </div>
      </div>
      <button type='button' className={styles.toggle} aria-pressed={open} onClick={() => setOpen(!open)}>
        {t.xray}
      </button>
    </div>
  );
}

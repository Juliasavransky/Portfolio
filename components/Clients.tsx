import Image from 'next/image';
import { type CSSProperties, type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import styles from './Clients.module.css';
import { type Client, clients } from '@/data/clients';
import { useOptions } from '@/lib/a11y';
import { sweep } from '@/lib/broomSweep';
import { useLang, useT } from '@/lib/i18n';

/** Bubble sizes in rem, repeated along the list. */
const SIZES = [8, 7, 7.5, 6.5, 7.5, 7, 8, 6.5, 7];

/** The largest logo that fits in a round bubble, and how much it grows once the bubble is gone. */
const measure = ({ width, height }: Client, size: number) => {
  const corner = Math.atan(height / width);
  const w = size * 0.78 * Math.cos(corner);
  const h = size * 0.78 * Math.sin(corner);
  const grow = Math.min(14 / w, 9 / h);
  return { '--size': `${size}rem`, '--w': `${w.toFixed(2)}rem`, '--h': `${h.toFixed(2)}rem`, '--grow': grow.toFixed(2), '--open': `${(h * grow).toFixed(2)}rem` };
};

/**
 * The clients' logos, small and grey in floating bubbles. A broom sweeps past once and brings their colours.
 * Hover, focus or a first tap pops a bubble and shows the logo. A click after that opens the client's site.
 */
export default function Clients() {
  const lang = useLang();
  const { clients: t, common } = useT();
  const still = useOptions().includes('still');
  const [swept, setSwept] = useState(false);
  const [paused, setPaused] = useState(false);
  const [popped, setPopped] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const broom = useRef<HTMLSpanElement>(null);
  /** Whether the bubble was already open when the press began. */
  const ready = useRef(true);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        watcher.disconnect();
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.a11y?.includes('still');
        if (!calm) sweep(broom.current!, list.current!);
        setSwept(true);
      },
      { threshold: 0.4 },
    );
    watcher.observe(list.current!);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (popped === null) return;
    const outside = (event: Event) => !(event.target as Element).closest('[data-popped]') && setPopped(null);
    const escape = (event: KeyboardEvent) => event.key === 'Escape' && setPopped(null);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [popped]);

  const pop = (i: number, target: HTMLElement) => {
    // An open logo is wider than its bubble, so near the edge it moves inwards.
    const item = target.closest('li')!;
    const { left, width } = item.getBoundingClientRect();
    const half = item.querySelector<HTMLElement>(`.${styles.name}`)!.offsetWidth / 2 + 12;
    const middle = left + width / 2;
    const page = document.documentElement.clientWidth;
    item.style.setProperty('--shift', `${Math.max(0, half - middle) - Math.max(0, middle + half - page)}px`);
    setPopped(i);
  };

  const handlers = (i: number) => ({
    onPointerEnter: (event: PointerEvent<HTMLElement>) => event.pointerType === 'mouse' && pop(i, event.currentTarget),
    onPointerLeave: (event: PointerEvent<HTMLElement>) => event.pointerType === 'mouse' && setPopped(null),
    onPointerDown: () => {
      ready.current = popped === i;
    },
    onFocus: (event: { currentTarget: HTMLElement }) => event.currentTarget.matches(':focus-visible') && pop(i, event.currentTarget),
    onBlur: () => setPopped(null),
    onClick: (event: MouseEvent<HTMLElement>) => {
      // The keyboard clicks without a press, and there the bubble is open already.
      if (event.detail === 0 || ready.current) return;
      event.preventDefault();
      pop(i, event.currentTarget);
    },
  });

  return (
    <section className={styles.section} aria-labelledby='clients' data-swept={swept || undefined} data-paused={paused || undefined}>
      <h2 id='clients' className={styles.title}>
        {t.title}
      </h2>
      <p className={styles.hint}>{t.hint}</p>
      <div className={styles.air}>
        <ul ref={list} className={styles.list}>
          {clients.map((client, i) => {
            const { name, logo, url, width, height } = client;
            const bubble = (
              <span className={styles.float}>
                <span className={styles.bubble} />
                <svg className={styles.drops} viewBox='-50 -50 100 100' aria-hidden='true'>
                  {Array.from({ length: 10 }, (_, drop) => (
                    <circle key={drop} r={drop % 2 ? 2 : 3.2} cx={44} transform={`rotate(${drop * 36 + i * 13})`} />
                  ))}
                </svg>
                <Image src={logo} alt={name[lang]} width={width} height={height} />
                <span className={styles.name} aria-hidden='true'>
                  {name[lang]}
                </span>
              </span>
            );
            return (
              <li key={logo} data-popped={popped === i || undefined} style={{ ...measure(client, SIZES[i % SIZES.length]), '--i': i } as CSSProperties}>
                {url ? (
                  <a href={url} target='_blank' rel='noopener noreferrer' className={styles.hit} {...handlers(i)}>
                    {bubble}
                    <span className='srOnly'>{common.newTab}</span>
                  </a>
                ) : (
                  <button type='button' className={styles.hit} {...handlers(i)}>
                    {bubble}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <span ref={broom} className={styles.broom} aria-hidden='true' />
      </div>
      {!still && (
        <button type='button' className={styles.pause} onClick={() => setPaused(!paused)}>
          {paused ? t.resume : t.pause}
        </button>
      )}
    </section>
  );
}

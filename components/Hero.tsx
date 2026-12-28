import Link from 'next/link';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';
import { hasOption } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';

/** Motion that starts by itself ends within five seconds (WCAG 2.2.2). */
const WANDER_MS = 5000;

/**
 * The opening effect: a round lens over the page shows the code behind it.
 * The same content is laid out twice. The second copy is the "code" look, cut to the lens circle,
 * so the two always line up. It is decoration: hidden from assistive tech and from clicks.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const { home } = useT();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let target: { x: number; y: number } | null = null;
    let at: { x: number; y: number } | null = null;
    let frame = 0;
    let wanderEnd = 0;
    let last = 0;

    const title = el.querySelector('h1');
    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (reduced.matches || hasOption('still')) return;
      wanderEnd ||= time + WANDER_MS;
      const frames = Math.min(4, (time - last) / (1000 / 60));
      last = time;
      if (!target && time > wanderEnd) return;
      const w = el.clientWidth;
      const top = title?.offsetTop ?? 0;
      const h = title?.offsetHeight ?? el.clientHeight;
      // With no mouse the lens wanders over the headline, then rests.
      const goal = target ?? {
        x: w * (0.5 + 0.3 * Math.cos(time / 3800)),
        y: top + h * (0.5 + 0.25 * Math.sin(time / 2600)),
      };
      // The same speed on every screen, also at 120 frames a second.
      const ease = 1 - (target ? 0.84 : 0.97) ** frames;
      at = at ? { x: at.x + (goal.x - at.x) * ease, y: at.y + (goal.y - at.y) * ease } : goal;
      el.style.setProperty('--x', `${at.x}px`);
      el.style.setProperty('--y', `${at.y}px`);
    };

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      target = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onLeave = () => {
      target = null;
    };

    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      wanderEnd = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    view.observe(el);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section ref={root} className={styles.hero} data-open={open}>
      <Content>
        <button type='button' className={styles.peek} aria-pressed={open} onClick={() => setOpen(!open)}>
          {open ? home.hideCode : home.seeCode}
        </button>
      </Content>
      <div className={styles.code} aria-hidden='true' inert>
        <Content decor>
          <span className={styles.peek}>{open ? home.hideCode : home.seeCode}</span>
        </Content>
      </div>
      <span className={styles.ring} aria-hidden='true' />
    </section>
  );
}

function Content({ children, decor }: { children: ReactNode; decor?: boolean }) {
  // The copy must not add a second heading or link to the page.
  const Title = decor ? 'div' : 'h1';
  const lang = useLang();
  const { home } = useT();
  return (
    <div className={styles.content}>
      <Title className={styles.title} data-tag='<h1>' data-end='</h1>'>
        <span className='topic'>{home.topic} </span>
        {home.title.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </Title>
      <div className={styles.foot}>
        <p className={styles.lead} data-tag='<p>' data-end='</p>'>
          {home.lead}
        </p>
        <div className={styles.actions} data-tag='<a>' data-end='</a>'>
          {decor ? (
            <>
              <span className={styles.cta}>{home.cta}</span>
              <span className={styles.second}>{home.work}</span>
            </>
          ) : (
            <>
              <Link href={`/${lang}/contact`} className={`${styles.cta} pressable`}>
                {home.cta}
              </Link>
              <Link href={`/${lang}/projects`} className={`${styles.second} pressable`}>
                {home.work}
              </Link>
            </>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

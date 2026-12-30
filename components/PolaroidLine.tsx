import Image from 'next/image';
import { type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import styles from './PolaroidLine.module.css';
import type { Project } from '@/data/projects';
import { hasOption } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';

/** From this many projects on, the string goes around in a circle. */
const LOOP_FROM = 5;
/** A press that moves less than this is a click. */
const CLICK = 6;

const mod = (value: number, count: number) => ((value % count) + count) % count;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Projects as polaroids on a sagging string. The one in the middle is large.
 * Drag, click, arrow keys and the slider all move the string, and the photos swing with its speed.
 * Every photo is a real link, and a photo that gets the keyboard focus comes to the middle.
 * The idea comes from "Hanging Polaroid Image Carousel" by Kedhareswer Naidu (21st.dev).
 */
export default function PolaroidLine({ projects }: { projects: Project[] }) {
  const lang = useLang();
  const { projects: t, common } = useT();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const count = projects.length;
  const loops = count >= LOOP_FROM;
  /** In Hebrew the next project hangs on the left. */
  const side = lang === 'he' ? -1 : 1;

  /** How far a photo is from the middle, counted in photos. */
  const distance = useCallback(
    (index: number, at: number) => (loops ? mod(index - at + count / 2, count) - count / 2 : index - at),
    [count, loops],
  );

  const line = useRef({ at: 0, speed: 0, target: 0, swing: 0, swingSpeed: 0, frame: 0, time: 0 });
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean; lastX: number; lastTime: number; speed: number } | null>(null);
  const dragged = useRef(false);

  const paint = useCallback(() => {
    const { at, swing } = line.current;
    list.current?.style.setProperty('--swing', `${swing.toFixed(2)}deg`);
    [...(list.current?.children ?? [])].forEach((item, i) => (item as HTMLElement).style.setProperty('--d', distance(i, at).toFixed(4)));
    setActive(mod(Math.round(at), count));
  }, [count, distance]);

  /** Runs only while something moves. */
  const run = useCallback(() => {
    const now = line.current;
    if (now.frame) return;
    now.time = performance.now();
    const step = (time: number) => {
      const total = Math.min((time - now.time) / 1000, 0.05);
      now.time = time;
      // Small steps keep the springs stable on slow screens.
      for (let left = total; left > 0; left -= 0.008) {
        const dt = Math.min(left, 0.008);
        if (!drag.current?.moved) {
          now.speed += ((now.target - now.at) * 90 - now.speed * 18) * dt;
          now.at += now.speed * dt;
        }
        now.swingSpeed += (now.speed * 260 * side - now.swing * 70 - now.swingSpeed * 4.5) * dt;
        now.swing = clamp(now.swing + now.swingSpeed * dt, -16, 16);
      }
      // A finger that stops moving stops the string.
      if (drag.current?.moved) now.speed *= 0.85;
      const rests =
        !drag.current?.moved &&
        Math.abs(now.target - now.at) < 0.001 &&
        Math.abs(now.speed) < 0.01 &&
        Math.abs(now.swing) < 0.05 &&
        Math.abs(now.swingSpeed) < 0.5;
      if (rests) Object.assign(now, { at: now.target, speed: 0, swing: 0, swingSpeed: 0 });
      paint();
      now.frame = rests ? 0 : requestAnimationFrame(step);
    };
    now.frame = requestAnimationFrame(step);
  }, [paint, side]);

  const isStill = () => hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const moveTo = (target: number) => {
    const now = line.current;
    now.target = loops ? target : clamp(target, 0, count - 1);
    if (isStill()) {
      Object.assign(now, { at: now.target, speed: 0, swing: 0, swingSpeed: 0 });
      paint();
    } else run();
  };
  const next = (step: number) => moveTo(Math.round(line.current.target) + step);
  /** The short way around to one project. */
  const show = (index: number) => {
    const from = Math.round(line.current.target);
    moveTo(from + Math.round(distance(index, from)));
  };

  // The photos arrive with a small swing.
  useEffect(() => {
    const now = line.current;
    if (!isStill()) {
      now.swingSpeed = 45;
      run();
    }
    return () => {
      cancelAnimationFrame(now.frame);
      now.frame = 0;
    };
  }, [run]);

  const photoWidth = () => (list.current ? parseFloat(getComputedStyle(list.current).columnGap) : 1);

  const onDown = (e: PointerEvent) => {
    dragged.current = false;
    if (!e.isPrimary || e.button !== 0 || count < 2) return;
    drag.current = { id: e.pointerId, x: e.clientX, from: line.current.at, moved: false, lastX: e.clientX, lastTime: e.timeStamp, speed: 0 };
  };
  const onMove = (e: PointerEvent) => {
    const hold = drag.current;
    const now = line.current;
    if (!hold || e.pointerId !== hold.id) return;
    if (!hold.moved) {
      if (Math.abs(e.clientX - hold.x) < CLICK) return;
      hold.moved = dragged.current = true;
      hold.x = e.clientX;
      hold.from = now.at;
      list.current?.setPointerCapture(e.pointerId);
      if (!isStill()) run();
    }
    const gap = photoWidth();
    let at = hold.from - ((e.clientX - hold.x) / gap) * side;
    // Past the ends of a short string there is resistance.
    if (!loops) at = clamp(at, 0, count - 1) + (at - clamp(at, 0, count - 1)) * 0.25;
    const elapsed = Math.max(e.timeStamp - hold.lastTime, 1) / 1000;
    hold.speed = hold.speed * 0.5 + (((hold.lastX - e.clientX) / gap) * side * 0.5) / elapsed;
    hold.lastX = e.clientX;
    hold.lastTime = e.timeStamp;
    now.at = at;
    now.speed = isStill() ? 0 : clamp(hold.speed, -8, 8);
    if (isStill()) paint();
  };
  const onEnd = (e: PointerEvent) => {
    const hold = drag.current;
    if (!hold || e.pointerId !== hold.id) return;
    drag.current = null;
    if (!hold.moved) return;
    const speed = e.timeStamp - hold.lastTime > 80 || e.type === 'pointercancel' ? 0 : hold.speed;
    moveTo(Math.round(line.current.at + clamp(speed * 0.22, -2, 2)));
  };

  const onClick = (e: MouseEvent, index: number) => {
    // The end of a drag is not a click, and a photo at the side comes to the middle first.
    if (dragged.current || (e.detail > 0 && index !== active)) e.preventDefault();
    if (!dragged.current && e.detail > 0 && index !== active) show(index);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -side, ArrowRight: side }[e.key];
    if (!step) return;
    e.preventDefault();
    const to = loops ? mod(active + step, count) : clamp(active + step, 0, count - 1);
    list.current?.children[to].querySelector('a')?.focus({ preventScroll: true });
  };

  const front = projects[active];
  return (
    <>
      <ul
        ref={list}
        className={styles.line}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onEnd}
        onPointerCancel={onEnd}
        onKeyDown={onKeyDown}
        onDragStart={(e) => e.preventDefault()}
      >
        {projects.map((project, i) => (
          <li key={project.url} className={styles.photo} data-front={i === active} style={{ '--d': distance(i, 0), '--tilt': `${[-1.5, 1, -0.5, 2][i % 4]}deg` } as CSSProperties}>
            <a
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => onClick(e, i)}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && show(i)}
            >
              <Image src={project.img} alt={project.alt[lang]} width={1518} height={721} sizes='(min-width: 800px) 45vw, 100vw' priority={i === 0} />
              <h2>{project.name[lang]}</h2>
              <span className='srOnly'>{common.newTab}</span>
            </a>
            <p className='srOnly'>{project.summary[lang]}</p>
          </li>
        ))}
      </ul>
      <div className={styles.about}>
        {/* The same words belong to the photos above, for screen readers. */}
        <div aria-hidden='true'>
          <p className={styles.name}>{front.name[lang]}</p>
          <p>{front.summary[lang]}</p>
        </div>
        <a href={front.url} target='_blank' rel='noopener noreferrer' className='button'>
          {t.visit}
          <span className='srOnly'>
            {' '}
            {front.name[lang]} {common.newTab}
          </span>
        </a>
      </div>
      {count > 1 && (
        <div className={styles.controls}>
          <button type='button' aria-label={t.previous} aria-disabled={!loops && active === 0} onClick={() => next(-1)}>
            <span aria-hidden='true' dir='ltr'>{lang === 'he' ? '>' : '<'}</span>
          </button>
          <input
            type='range'
            min={1}
            max={count}
            value={active + 1}
            aria-label={t.pick}
            aria-valuetext={front.name[lang]}
            onChange={(e) => show(Number(e.target.value) - 1)}
          />
          <button type='button' aria-label={t.next} aria-disabled={!loops && active === count - 1} onClick={() => next(1)}>
            <span aria-hidden='true' dir='ltr'>{lang === 'he' ? '<' : '>'}</span>
          </button>
          <span className={styles.count} dir='ltr' aria-hidden='true'>
            {active + 1} / {count}
          </span>
        </div>
      )}
    </>
  );
}

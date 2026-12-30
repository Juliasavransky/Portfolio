import { useEffect, useRef } from 'react';
import { useOptions } from '@/lib/a11y';
import { drawHut, HUT_HEIGHT, HUT_SECONDS, HUT_WIDTH } from '@/lib/hut';

/** Turning back is faster than the story itself. */
const WAY_BACK = 1.6;
/** So is a half turn under the mouse. */
const TURN_SPEED = 1.8;

type Props = {
  /** Plays the story forwards. When it turns false, the hut turns its back to us again. */
  awake: boolean;
  onDone?: () => void;
  /** Each hover or tap turns the open hut half a circle: its back, and then its open door again. */
  playful?: boolean;
  className?: string;
};

/** The witch's hut on chicken legs (lib/hut.ts). Decoration only: whatever it leads to needs its own link. */
export default function Hut({ awake, onDone, playful, className }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(onDone);
  /** Where the story is, in seconds. It turns around from there when the visitor changes their mind. */
  const time = useRef(0);
  const smoky = useRef(true);
  const halfTurn = useRef<() => void>(() => {});
  const still = useOptions().includes('still');

  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    const el = canvas.current!;
    const css = getComputedStyle(el);
    const read = (name: string) => css.getPropertyValue(`--${name}`).trim();
    const color = { bg: read('bg'), yellow: read('yellow'), purple: read('purple'), grey: read('grey'), white: read('white') };
    let frame = 0;
    let away = false;
    let turning = false;

    const draw = () => {
      const scale = Math.min(devicePixelRatio, 2);
      const width = Math.round(el.clientWidth * scale);
      const height = Math.round((width * HUT_HEIGHT) / HUT_WIDTH);
      if (el.width !== width || el.height !== height) Object.assign(el, { width, height });
      drawHut(el.getContext('2d')!, width, time.current, color, smoky.current, away);
    };
    const resize = new ResizeObserver(draw);

    const end = awake ? HUT_SECONDS : 0;
    // Smoke cannot go back into a chimney
    smoky.current = awake && time.current === 0;
    const calm = still || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) time.current = end;
    if (time.current === end) {
      if (awake) done.current?.();
    } else {
      let last = performance.now();
      const run = (now: number) => {
        // A hidden tab stops the clock, so nothing is skipped
        const passed = Math.min(0.05, Math.max(0, now - last) / 1000);
        last = now;
        time.current = awake ? Math.min(end, time.current + passed) : Math.max(end, time.current - passed * WAY_BACK);
        draw();
        if (time.current !== end) frame = requestAnimationFrame(run);
        else if (awake) done.current?.();
      };
      frame = requestAnimationFrame(run);
    }
    halfTurn.current = () => {
      if (!awake || calm || turning || (time.current !== HUT_SECONDS && time.current !== 0)) return;
      const front = time.current === HUT_SECONDS;
      const goal = front ? 0 : HUT_SECONDS;
      turning = true;
      // Always around in the same direction: away from us by going on, not by going back
      away = front;
      smoky.current = false;
      let last = performance.now();
      const run = (now: number) => {
        const passed = Math.min(0.05, Math.max(0, now - last) / 1000) * TURN_SPEED;
        last = now;
        time.current = front ? Math.max(goal, time.current - passed) : Math.min(goal, time.current + passed);
        draw();
        if (time.current !== goal) frame = requestAnimationFrame(run);
        else turning = false;
      };
      frame = requestAnimationFrame(run);
    };
    // Also draws the first picture
    resize.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [awake, still]);

  return (
    <canvas
      ref={canvas}
      className={className}
      style={{ aspectRatio: `${HUT_WIDTH} / ${HUT_HEIGHT}` }}
      aria-hidden='true'
      onPointerEnter={playful ? (event) => event.pointerType === 'mouse' && halfTurn.current() : undefined}
      onClick={playful ? () => halfTurn.current() : undefined}
    />
  );
}

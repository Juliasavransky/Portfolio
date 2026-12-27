import { useEffect, useRef } from 'react';
import { useOptions } from '@/lib/a11y';
import { drawHut, HUT_HEIGHT, HUT_SECONDS, HUT_WIDTH } from '@/lib/hut';

type Props = {
  /** Starts the story. When it turns false, the hut goes back to sleep. */
  awake: boolean;
  onDone?: () => void;
  className?: string;
};

/** The witch's hut on chicken legs (lib/hut.ts). Decoration only: whatever it leads to needs its own link. */
export default function Hut({ awake, onDone, className }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(onDone);
  const still = useOptions().includes('still');

  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    const el = canvas.current!;
    const css = getComputedStyle(el);
    const read = (name: string) => css.getPropertyValue(`--${name}`).trim();
    const color = { bg: read('bg'), yellow: read('yellow'), purple: read('purple'), grey: read('grey'), white: read('white') };
    let time = 0;
    let frame = 0;

    const draw = () => {
      const scale = Math.min(devicePixelRatio, 2);
      const width = Math.round(el.clientWidth * scale);
      const height = Math.round((width * HUT_HEIGHT) / HUT_WIDTH);
      if (el.width !== width || el.height !== height) Object.assign(el, { width, height });
      drawHut(el.getContext('2d')!, width, time, color);
    };
    const resize = new ResizeObserver(draw);

    if (awake) {
      if (still || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        time = HUT_SECONDS;
        done.current?.();
      } else {
        let last = performance.now();
        const run = (now: number) => {
          // A hidden tab stops the clock, so nothing is skipped
          time = Math.min(HUT_SECONDS, time + Math.min(0.05, Math.max(0, now - last) / 1000));
          last = now;
          draw();
          if (time < HUT_SECONDS) frame = requestAnimationFrame(run);
          else done.current?.();
        };
        frame = requestAnimationFrame(run);
      }
      resize.observe(el);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [awake, still]);

  return <canvas ref={canvas} className={className} style={{ aspectRatio: `${HUT_WIDTH} / ${HUT_HEIGHT}` }} aria-hidden='true' />;
}

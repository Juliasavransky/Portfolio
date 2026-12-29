import { type PointerEvent, useRef, useState } from 'react';

/** Dragging a broom across a picture. The picture is the broom's parent, and `--sketch-x` on it is where the broom stands. */
export function useBroom() {
  /** In percent from the left. Until the broom is moved, the style sheet decides. */
  const [at, setAt] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  /** Where the pointer and the broom were when it was caught, so it never jumps. */
  const start = useRef({ pointer: 0, edge: 0 });
  const moved = useRef(false);

  const handlers = (onTap: () => void) => ({
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      moved.current = false;
      start.current = {
        pointer: e.clientX,
        edge: parseFloat(getComputedStyle(e.currentTarget.parentElement!).getPropertyValue('--sketch-x')),
      };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const { pointer, edge } = start.current;
      const by = e.clientX - pointer;
      // A tap that trembles, or a finger that scrolls the page, is not a drag.
      if (!moved.current && Math.abs(by) < 5) return;
      moved.current = true;
      setDragging(true);
      setAt(Math.min(100, Math.max(0, edge + (by / e.currentTarget.parentElement!.clientWidth) * 100)));
    },
    onLostPointerCapture: () => setDragging(false),
    onClick: () => {
      if (!moved.current) onTap();
    },
  });

  return { at, setAt, dragging, handlers };
}

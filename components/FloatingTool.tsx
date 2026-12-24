import { type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import styles from './FloatingTools.module.css';
import { useT } from '@/lib/i18n';
import { type Place, type ToolId, placeTool, toggleSmall, useToolbox } from '@/lib/toolbox';

const SIZE = 52;
const EDGE = 10;
const DRAG_STARTS = 6;
const LONG_PRESS = 500;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const freeSpace = () => ({
  width: document.documentElement.clientWidth - SIZE - EDGE * 2,
  height: window.innerHeight - SIZE - EDGE * 2,
});

type Props = { id: ToolId; name: string; hidden?: boolean; children: ReactNode };

/** One floating button that can be dragged, and shrunk with the small X. A long press shows the X on touch screens. */
export default function FloatingTool({ id, name, hidden = false, children }: Props) {
  const { tools: t } = useT();
  const { small: smallTools, places } = useToolbox();
  const [dragged, setDragged] = useState<Place | null>(null);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const stopListening = useRef(() => {});
  const touched = useRef(false);
  const skipClick = useRef(false);

  const small = smallTools.includes(id);
  const place = dragged ?? places[id];

  useEffect(() => {
    if (!held) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setHeld(false);
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, [held]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    skipClick.current = false;
    if (e.button !== 0 || (e.target as Element).closest('[data-resize]')) return;
    touched.current = e.pointerType !== 'mouse';
    const { pointerId, pointerType, clientX, clientY } = e;
    const rect = e.currentTarget.getBoundingClientRect();
    let dropAt: Place | null = null;

    const timer = window.setTimeout(() => {
      if (pointerType === 'mouse') return;
      skipClick.current = true;
      setHeld(true);
    }, LONG_PRESS);

    // On the window, because a quick move leaves the button behind.
    const onMove = (move: globalThis.PointerEvent) => {
      if (move.pointerId !== pointerId) return;
      if (!dropAt) {
        if (Math.hypot(move.clientX - clientX, move.clientY - clientY) < DRAG_STARTS) return;
        window.clearTimeout(timer);
        skipClick.current = true;
      }
      const free = freeSpace();
      dropAt = {
        x: clamp((move.clientX - (clientX - rect.left) - EDGE) / free.width),
        y: clamp((move.clientY - (clientY - rect.top) - EDGE) / free.height),
      };
      setDragged(dropAt);
    };
    const onEnd = (end: globalThis.PointerEvent) => {
      if (end.pointerId !== pointerId) return;
      release();
      if (dropAt) placeTool(id, awayFromOthers(dropAt, box.current));
      setDragged(null);
    };
    const release = () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      stopListening.current = () => {};
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
    stopListening.current = release;
  };

  useEffect(() => () => stopListening.current(), []);

  const onClickCapture = (e: MouseEvent) => {
    // detail is 0 for a click from the keyboard, which never follows a drag.
    if (!skipClick.current || e.detail === 0) return;
    skipClick.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      ref={box}
      className={styles.slot}
      style={place && ({ '--x': place.x, '--y': place.y } as CSSProperties)}
      data-tool={id}
      data-placed={Boolean(place)}
      data-dragging={Boolean(dragged)}
      data-small={small}
      data-held={held}
      data-hidden={hidden}
      onPointerDown={onDown}
      onClickCapture={onClickCapture}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => touched.current && e.preventDefault()}
    >
      {children}
      <button
        type='button'
        data-resize
        className={styles.resize}
        aria-label={`${small ? t.enlarge : t.shrink}: ${name}`}
        onClick={() => {
          toggleSmall(id);
          setHeld(false);
        }}
      >
        <svg viewBox='0 0 12 12' aria-hidden='true'>
          <path d={small ? 'M6 1v10M1 6h10' : 'M2 2l8 8M10 2l-8 8'} />
        </svg>
      </button>
    </div>
  );
}

/** A button dropped on top of another one moves up or down until both can be seen. */
function awayFromOthers(place: Place, self: HTMLElement | null): Place {
  const free = freeSpace();
  const others = [...document.querySelectorAll<HTMLElement>('[data-tool]')]
    .filter((tool) => tool !== self)
    .map((tool) => tool.getBoundingClientRect());
  const step = SIZE + 8;
  const left = EDGE + place.x * free.width;
  const top = EDGE + place.y * free.height;
  const isFree = (y: number) =>
    y >= EDGE &&
    y <= EDGE + free.height &&
    others.every((other) => Math.abs(other.left - left) >= SIZE || Math.abs(other.top - y) >= SIZE);
  const y = [0, -1, 1, -2, 2, -3, 3].map((n) => top + n * step).find(isFree) ?? top;
  return { x: place.x, y: clamp((y - EDGE) / free.height) };
}

import { type PointerEvent, type ReactNode, useEffect, useRef } from 'react';
import styles from './ScratchCard.module.css';
import { hasOption } from '@/lib/a11y';

/** How wide the coin scratches, in pixels. */
const COIN = 38;
/** The rest of the cover falls off by itself once this much of it is gone. */
const ENOUGH = 0.6;
/** The cover is counted in small squares of this size, in pixels. */
const CELL = 12;
const FADE_MS = 700;
const MAX_FLAKES = 24;

type Spot = { x: number; y: number };

const isCalm = () => hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Props = {
  /** What is written on the cover. */
  label: string;
  covered: boolean;
  onReveal: () => void;
  children: ReactNode;
};

/**
 * A lottery card: a grey layer that a coin scratches off. The mouse only has to pass over it, a finger has to touch it.
 * It needs a button beside it that calls onReveal, for whoever does not scratch.
 */
export default function ScratchCard({ label, covered, onReveal, children }: Props) {
  const card = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const coin = useRef<HTMLSpanElement>(null);
  const last = useRef<Spot | null>(null);
  /** Every scratch so far, as parts of the card, to draw them again when its size changes. */
  const lines = useRef<[Spot, Spot][]>([]);
  const gone = useRef(new Set<number>());
  const leaving = useRef(false);

  useEffect(() => {
    if (!covered) return;
    const el = cover.current!;
    lines.current = [];
    gone.current.clear();
    leaving.current = false;
    let stopped = false;
    const font = `700 {size}px ${getComputedStyle(el).fontFamily}`;
    const paint = () => {
      if (stopped) return;
      const { clientWidth: width, clientHeight: height } = el;
      const scale = Math.min(devicePixelRatio, 2);
      Object.assign(el, { width: Math.round(width * scale), height: Math.round(height * scale) });
      const ctx = el.getContext('2d')!;
      ctx.scale(scale, scale);
      drawCover(ctx, width, height, label, font);
      gone.current.clear();
      lines.current.forEach(([from, to]) => erase(el, gone.current, from, to));
    };
    const resize = new ResizeObserver(paint);
    resize.observe(el);
    // The handwriting font is loaded only when it is needed.
    document.fonts.load(font.replace('{size}', '40'), label).then(paint, () => {});
    return () => {
      stopped = true;
      resize.disconnect();
    };
  }, [covered, label]);

  const finish = () => {
    leaving.current = true;
    coin.current!.hidden = true;
    if (isCalm()) return onReveal();
    cover.current!
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: 'ease-out', fill: 'forwards' })
      .finished.then(onReveal, () => {});
  };

  const scratch = (event: { clientX: number; clientY: number }) => {
    const box = cover.current!.getBoundingClientRect();
    const spot = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    const from = last.current;
    last.current = spot;
    if (!from || leaving.current) return;
    lines.current.push([from, spot]);
    if (erase(cover.current!, gone.current, from, spot) >= ENOUGH) finish();
  };

  /** A few crumbs of the cover fall from under the coin. */
  const crumble = (event: PointerEvent) => {
    const el = card.current!;
    if (isCalm() || Math.random() > 0.35 || el.querySelectorAll('i').length >= MAX_FLAKES) return;
    const box = el.getBoundingClientRect();
    const flake = document.createElement('i');
    flake.className = styles.flake;
    flake.style.left = `${event.clientX - box.left}px`;
    flake.style.top = `${event.clientY - box.top}px`;
    el.append(flake);
    const side = (Math.random() - 0.5) * 60;
    flake.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${side}px, ${60 + Math.random() * 60}px) rotate(${side * 6}deg)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(0.3, 0, 0.8, 0.6)' },
    ).onfinish = () => flake.remove();
  };

  /** A finger has no cursor, so the coin follows it. */
  const showCoin = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') return;
    const box = card.current!.getBoundingClientRect();
    const el = coin.current!;
    el.hidden = leaving.current;
    el.style.transform = `translate(${event.clientX - box.left}px, ${event.clientY - box.top}px)`;
  };
  const lift = () => {
    last.current = null;
    coin.current!.hidden = true;
  };

  return (
    <div ref={card} className={styles.card}>
      <div className={styles.under} data-covered={covered}>
        {/* Hidden from screen readers too, until it is revealed */}
        <div inert={covered} aria-hidden={covered}>
          {children}
        </div>
        {covered && (
          <canvas
            ref={cover}
            className={styles.cover}
            aria-hidden='true'
            onPointerDown={(event) => {
              if (!event.isPrimary) return;
              last.current = null;
              scratch(event);
              showCoin(event);
            }}
            onPointerMove={(event) => {
              if (!event.isPrimary) return;
              const all = event.nativeEvent.getCoalescedEvents?.() ?? [];
              (all.length ? all : [event.nativeEvent]).forEach(scratch);
              showCoin(event);
              if (!leaving.current) crumble(event);
            }}
            onPointerLeave={lift}
            onPointerCancel={lift}
          />
        )}
      </div>
      <span ref={coin} className={styles.coin} aria-hidden='true' hidden />
    </div>
  );
}

/** Takes one line of the cover off. The places are parts of the card, from 0 to 1. Returns how much is gone. */
function erase(el: HTMLCanvasElement, gone: Set<number>, from: Spot, to: Spot) {
  const { clientWidth: width, clientHeight: height } = el;
  const ctx = el.getContext('2d')!;
  const [a, b] = [from, to].map(({ x, y }) => ({ x: x * width, y: y * height }));
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineCap = 'round';
  // Bristly edges: a few thinner lines beside the main one
  for (const [shift, thick] of [[0, 0.72], [-0.38, 0.16], [0.4, 0.2], [0.5, 0.06], [-0.5, 0.07]]) {
    ctx.lineWidth = COIN * thick;
    ctx.beginPath();
    ctx.moveTo(a.x + shift * COIN * 0.6, a.y + shift * COIN);
    ctx.lineTo(b.x + shift * COIN * 0.6, b.y + shift * COIN);
    ctx.stroke();
  }
  ctx.restore();

  const columns = Math.ceil(width / CELL);
  const rows = Math.ceil(height / CELL);
  const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / CELL));
  const reach = COIN * 0.4;
  for (let i = 0; i <= steps; i++) {
    const x = a.x + ((b.x - a.x) * i) / steps;
    const y = a.y + ((b.y - a.y) * i) / steps;
    for (let row = Math.max(0, Math.floor((y - reach) / CELL)); row <= Math.min(rows - 1, (y + reach) / CELL); row++) {
      for (let column = Math.max(0, Math.floor((x - reach) / CELL)); column <= Math.min(columns - 1, (x + reach) / CELL); column++) {
        if (Math.hypot((column + 0.5) * CELL - x, (row + 0.5) * CELL - y) <= reach) gone.add(row * columns + column);
      }
    }
  }
  return gone.size / (columns * rows);
}

/** Grey foil with rows of code tags, and one line of handwriting. */
function drawCover(ctx: CanvasRenderingContext2D, width: number, height: number, label: string, font: string) {
  ctx.fillStyle = '#7b7b7d';
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(29 29 29 / 0.22)';
  ctx.font = '700 15px monospace';
  for (let row = 0; row * 26 < height + 26; row++) {
    for (let x = row % 2 ? 0 : 29; x < width + 29; x += 58) ctx.fillText('</>', x, row * 26 + 8);
  }
  ctx.restore();

  let size = Math.min(54, height * 0.42);
  ctx.font = font.replace('{size}', String(size));
  size *= Math.min(1, (width * 0.82) / ctx.measureText(label).width);
  ctx.font = font.replace('{size}', String(size));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#4b116f';
  ctx.strokeText(label, width / 2, height / 2);
  ctx.fillStyle = '#fff';
  ctx.fillText(label, width / 2, height / 2);
}

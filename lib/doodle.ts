/**
 * The drawing engine of the drawing board on the home page. A picture is a list of strokes, so it can be undone, resized and saved.
 * Points are kept relative to the middle of the paper, in units of its shorter side.
 */
export const BRUSHES = ['ink', 'sparks', 'code', 'bubbles', 'eraser'] as const;
export type Brush = (typeof BRUSHES)[number];
export const INKS = { yellow: '#ffcc00', white: '#ffffff', purple: '#4b116f', black: '#1d1d1d', grey: '#7b7b7d' } as const;
export type Ink = keyof typeof INKS;
export const PAPERS = ['purple', 'black', 'yellow', 'white'] as const satisfies readonly Ink[];
export type Paper = (typeof PAPERS)[number];
/** How many times a stroke repeats around the middle. 2 is a mirror. */
export const MIRRORS = [1, 2, 8, 14] as const;
export type Mirror = (typeof MIRRORS)[number];

export type Point = { x: number; y: number };
export type Stroke = {
  /** Drawn by the broom and not by the visitor. */
  byBroom?: boolean; brush: Brush; ink: Ink; mirror: number; seed: number; points: Point[] };

const CODE = '{}</>;=()*[]#+&';

/** The same picture every time: random numbers come from the seed of the stroke. */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
};

type Place = (p: Point) => Point;
const places = (mirror: number): Place[] => {
  if (mirror === 1) return [(p) => p];
  if (mirror === 2) return [(p) => p, ({ x, y }) => ({ x: -x, y })];
  return Array.from({ length: mirror }, (_, i) => {
    // Pairs of a turn and its reflection, like a kaleidoscope.
    const turn = (Math.floor(i / 2) * 4 * Math.PI) / mirror;
    const flip = i % 2 ? -1 : 1;
    return ({ x, y }: Point) => ({
      x: x * flip * Math.cos(turn) - y * Math.sin(turn),
      y: x * flip * Math.sin(turn) + y * Math.cos(turn),
    });
  });
};

/** Draws one stroke step by step, so a line grows under the hand and can be drawn again in one go. */
export class Pen {
  private last: Point | null = null;
  private middle: Point | null = null;
  private width = 0;
  private gap = 0;
  private count = 0;
  private readonly next: () => number;
  private readonly copies: Place[];

  constructor(
    private readonly ctx: CanvasRenderingContext2D,
    private readonly unit: number,
    private readonly center: Point,
    private readonly stroke: Omit<Stroke, 'points'>,
  ) {
    this.next = random(stroke.seed);
    this.copies = places(stroke.mirror);
  }

  private on = (p: Point): Point => ({ x: this.center.x + p.x * this.unit, y: this.center.y + p.y * this.unit });

  add(point: Point) {
    const { brush, ink } = this.stroke;
    this.ctx.save();
    this.ctx.fillStyle = this.ctx.strokeStyle = INKS[ink];
    this.ctx.lineCap = this.ctx.lineJoin = 'round';
    // Right-to-left pages turn brackets around.
    this.ctx.direction = 'ltr';
    if (brush === 'eraser') this.ctx.globalCompositeOperation = 'destination-out';
    if (brush === 'ink' || brush === 'eraser') this.line(point);
    else this.stamps(point);
    this.ctx.restore();
    this.last = point;
  }

  private line(point: Point) {
    const { ctx, unit, last } = this;
    const eraser = this.stroke.brush === 'eraser';
    if (!last) {
      this.width = eraser ? 0.07 : 0.013;
      this.middle = point;
      for (const place of this.copies) {
        const { x, y } = this.on(place(point));
        ctx.beginPath();
        ctx.arc(x, y, (this.width * unit) / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }
    // A slow hand leaves a thick line, a fast one a thin line.
    const speed = Math.hypot(point.x - last.x, point.y - last.y);
    if (!eraser) this.width += (Math.max(0.004, 0.017 - speed * 0.28) - this.width) * 0.25;
    ctx.lineWidth = this.width * unit;
    const from = this.middle!;
    const to = { x: (last.x + point.x) / 2, y: (last.y + point.y) / 2 };
    for (const place of this.copies) {
      const [a, b, c] = [from, last, to].map((p) => this.on(place(p)));
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(b.x, b.y, c.x, c.y);
      ctx.stroke();
    }
    this.middle = to;
  }

  private stamps(point: Point) {
    const { brush } = this.stroke;
    if (!this.last) return this.stamp(point, 0);
    const from = this.last;
    const long = Math.hypot(point.x - from.x, point.y - from.y);
    const angle = Math.atan2(point.y - from.y, point.x - from.x);
    while (this.gap <= long) {
      const n = long ? this.gap / long : 0;
      this.stamp({ x: from.x + (point.x - from.x) * n, y: from.y + (point.y - from.y) * n }, angle);
      this.gap += brush === 'code' ? 0.036 : brush === 'sparks' ? 0.026 : 0.045 + this.next() * 0.03;
    }
    this.gap -= long;
  }

  private stamp(point: Point, angle: number) {
    const { ctx, unit, next } = this;
    const { brush } = this.stroke;
    const [size, side, along] = [next(), next() - 0.5, next() - 0.5];
    const spread = brush === 'code' ? 0 : brush === 'sparks' ? 0.055 : 0.03;
    const p = { x: point.x + along * spread, y: point.y + side * spread };
    const ahead = { x: p.x + Math.cos(angle) * 0.01, y: p.y + Math.sin(angle) * 0.01 };
    const letter = CODE[this.count++ % CODE.length];
    for (const place of this.copies) {
      const { x, y } = this.on(place(p));
      ctx.beginPath();
      if (brush === 'code') {
        const to = this.on(place(ahead));
        let turn = Math.atan2(to.y - y, to.x - x);
        // Letters never stand on their head.
        if (Math.abs(turn) > Math.PI / 2) turn += Math.PI;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(turn);
        ctx.font = `700 ${0.048 * unit}px ui-monospace, Menlo, Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(letter, 0, 0);
        ctx.restore();
      } else if (brush === 'sparks') {
        const r = (0.004 + size ** 3 * 0.026) * unit;
        for (let i = 0; i < 8; i++) {
          const reach = i % 2 ? r * 0.28 : r;
          ctx.lineTo(x + Math.sin((i * Math.PI) / 4) * reach, y - Math.cos((i * Math.PI) / 4) * reach);
        }
        ctx.fill();
      } else {
        const r = (0.008 + size * 0.024) * unit;
        ctx.lineWidth = 0.0035 * unit;
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, r * 0.62, Math.PI * 1.05, Math.PI * 1.45);
        ctx.stroke();
      }
    }
  }
}

export const unitOf = (width: number, height: number) => Math.min(width, height);

export function drawStrokes(ctx: CanvasRenderingContext2D, width: number, height: number, strokes: Stroke[]) {
  ctx.clearRect(0, 0, width, height);
  for (const stroke of strokes) {
    const pen = new Pen(ctx, unitOf(width, height), { x: width / 2, y: height / 2 }, stroke);
    stroke.points.forEach((point) => pen.add(point));
  }
}

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

/** A few strokes that always make a flower of lines, for whoever does not want to draw. `half` is half the paper. */
export function conjure(paper: Paper, half: Point): Stroke[] {
  const inks: Ink[] = paper === 'purple' ? ['yellow', 'white'] : paper === 'black' ? ['yellow', 'white', 'grey'] : ['purple', 'black'];
  const mirror = pick([10, 14] as const);
  const start = Math.random() * inks.length;
  const reach = Math.min(half.x, half.y) * 0.94;
  const kinds: Brush[] = ['ink', 'ink', pick(['sparks', 'bubbles'] as const), pick(['code', 'ink'] as const)];
  return kinds.map((brush, i) => {
    const [petals, lean, phase] = [pick([1, 2, 3]), 0.2 + Math.random() * 0.5, Math.random() * Math.PI * 2];
    const [near, far] = [reach * (0.18 + i * 0.16), reach * (0.52 + i * 0.16)];
    return {
      byBroom: true,
      brush,
      ink: inks[Math.floor(start + i) % inks.length],
      mirror,
      seed: Math.floor(Math.random() * 1e9),
      points: Array.from({ length: 70 }, (_, step) => {
        const n = step / 69;
        const r = near + (far - near) * (0.5 - 0.5 * Math.cos(n * Math.PI * 2 * petals));
        const turn = phase + n * lean * Math.PI + 0.25 * Math.sin(n * Math.PI * 4);
        return { x: Math.cos(turn) * r, y: Math.sin(turn) * r };
      }),
    };
  });
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** The picture, written in code: every small square of it becomes a letter in the nearest brand colour. */
export function drawAsCode(ctx: CanvasRenderingContext2D, picture: HTMLCanvasElement, paper: Paper) {
  const { width, height } = ctx.canvas;
  // Enough letters to recognise the picture, and still letters.
  const columns = Math.round(Math.max(64, Math.min(170, 64 + (width / height - 0.8) * 150)));
  const cell = width / columns;
  const rows = Math.ceil(height / (cell * 1.5));
  const small = document.createElement('canvas');
  small.width = columns;
  small.height = rows;
  const reader = small.getContext('2d', { willReadFrequently: true })!;
  reader.imageSmoothingQuality = 'high';
  reader.drawImage(picture, 0, 0, columns, rows);
  const { data } = reader.getImageData(0, 0, columns, rows);
  const blank = channels(INKS[paper]);
  // The page of code is dark, so dark colours take a light one. On light paper they are the main ones.
  const light = paper === 'yellow' || paper === 'white';
  const dark = { purple: light ? INKS.yellow : INKS.grey, black: light ? INKS.white : INKS.grey };
  const looks = (['yellow', 'white', 'purple', 'black'] as const).map((ink) => ({
    from: channels(INKS[ink]),
    to: ink === 'purple' || ink === 'black' ? dark[ink] : INKS[ink],
  }));
  const words = '<div class="magic"> const dream = () => { return <YourSite /> } </div> ';

  ctx.fillStyle = INKS.black;
  ctx.fillRect(0, 0, width, height);
  ctx.font = `700 ${cell * 1.55}px ui-monospace, Menlo, Consolas, monospace`;
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const at = (row * columns + column) * 4;
      const color = [data[at], data[at + 1], data[at + 2]];
      const far = (other: number[]) => Math.hypot(...color.map((c, i) => c - other[i]));
      const seen = Math.min(1, far(blank) / 130);
      // The colour under a thin line is mixed with the paper, so take the paper out of it first.
      const pure = color.map((c, i) => Math.max(0, Math.min(255, blank[i] + (c - blank[i]) / Math.max(0.25, seen))));
      const near = looks.reduce((best, look) => {
        const gap = (l: typeof look) => Math.hypot(...pure.map((c, i) => c - l.from[i]));
        return gap(look) < gap(best) ? look : best;
      });
      ctx.globalAlpha = seen < 0.14 ? 0.16 : 0.45 + 0.55 * seen;
      ctx.fillStyle = seen < 0.14 ? INKS.grey : near.to;
      ctx.fillText(words[(row * 17 + column) % words.length], (column + 0.5) * cell, (row + 0.5) * cell * 1.5);
    }
  }
  ctx.globalAlpha = 1;
}

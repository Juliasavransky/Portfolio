import { stored } from './stored';
import type { Point } from './doodle';

/** The three signs that hide on the About, Process and Projects pages. Drawn on the play page, they open the hut. */
export const SIGNS = ['bolt', 'star', 'spiral'] as const;
export type Sign = (typeof SIGNS)[number];

/** Off in production until the server has a key for the coupons (next.config.mjs). */
export const SIGNS_ON = Boolean(process.env.SIGNS_ON);

/** Both lists are kept on the visitor's device, because the signs are on different pages. Found: already drawn on the play page. */
export const foundSigns = stored<Sign[]>('ww-signs', []);

/** Pressed on its page, but maybe not drawn yet. */
const pocket = stored<Sign[]>('ww-collected', []);

export function collectSign(sign: Sign) {
  if (!pocket.get().includes(sign)) pocket.set([...pocket.get(), sign]);
}

/** The drawn signs first, then those that still wait to be drawn. Whoever draws a sign has it too. */
export function useCollected(): Sign[] {
  return [...new Set([...foundSigns.useValue(), ...pocket.useValue()])];
}

const hinted = new Set<Sign>();

/** True only once per sign in each visit, so the arrow does not nag. */
export function hintOnce(sign: Sign) {
  const key = `ww-hint-${sign}`;
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {
    // Storage can be blocked. Then the page remembers until it is closed.
  }
  if (hinted.has(sign)) return false;
  hinted.add(sign);
  return true;
}

/** Returns true if the sign was not found before. */
export function findSign(sign: Sign) {
  const found = foundSigns.get();
  if (found.includes(sign)) return false;
  foundSigns.set([...found, sign]);
  return true;
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Drops the points that hardly bend the line (Douglas and Peucker), so only its corners stay. */
function corners(points: Point[], tolerance: number): Point[] {
  const [first, last] = [points[0], points[points.length - 1]];
  const length = distance(first, last);
  let far = 0;
  let at = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const away = length
      ? Math.abs((last.x - first.x) * (first.y - p.y) - (first.x - p.x) * (last.y - first.y)) / length
      : distance(p, first);
    if (away > far) [far, at] = [away, i];
  }
  if (!(far > tolerance)) return [first, last];
  return [...corners(points.slice(0, at + 1), tolerance).slice(0, -1), ...corners(points.slice(at), tolerance)];
}

/** How far the line turns at each corner, in degrees. The side of the turn is its sign. */
const turns = (points: Point[]) =>
  points.slice(1, -1).map((p, i) => {
    const [a, b] = [points[i], points[i + 2]];
    const turn = Math.atan2(b.y - p.y, b.x - p.x) - Math.atan2(p.y - a.y, p.x - a.x);
    return (Math.atan2(Math.sin(turn), Math.cos(turn)) * 180) / Math.PI;
  });

/** Reads one line as a sign, in any size, angle and direction. Null for any other line. */
export function readSign(points: Point[]): Sign | null {
  if (points.length < 4) return null;
  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);
  const size = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  if (size < 0.08) return null;

  let line = corners(points, size * 0.06);
  // A hand often leaves a small hook where the line starts or ends.
  const hook = size * 0.13;
  if (line.length > 3 && distance(line[0], line[1]) < hook) line = line.slice(1);
  if (line.length > 3 && distance(line[line.length - 1], line[line.length - 2]) < hook) line = line.slice(0, -1);

  // A side that is a little bent is still one side.
  const bends = turns(line).filter((bend) => Math.abs(bend) > 20);
  const total = Math.abs(bends.reduce((sum, bend) => sum + bend, 0));
  const oneWay = bends.every((bend) => bend > 0) || bends.every((bend) => bend < 0);
  const zigzag = bends.every((bend, i) => !i || bend * bends[i - 1] < 0);
  const closed = distance(line[0], line[line.length - 1]) < size * 0.4;

  // Three strokes, there and back and there again
  if (bends.length === 2 && zigzag && bends.every((bend) => Math.abs(bend) > 85)) return 'bolt';
  // Five long strokes that cross each other
  if (bends.length === 4 && oneWay && closed && bends.every((bend) => Math.abs(bend) > 95)) return 'star';
  // The outline of a star: in and out, five times
  if (bends.length >= 8 && bends.length <= 10 && zigzag && closed) return 'star';
  // Round and round, always the same way, and farther from the start each time
  const sharp = bends.some((bend) => Math.abs(bend) > 145);
  if (total > 420 && !sharp && isOpening(points)) return 'spiral';
  return null;
}

/** True when the distance from one end of the line grows, so rings on top of each other are not a spiral. */
function isOpening(points: Point[]) {
  const from = (center: Point) => {
    const third = Math.floor(points.length / 3);
    const mean = (part: Point[]) => part.reduce((sum, p) => sum + distance(p, center), 0) / part.length;
    const parts = [mean(points.slice(0, third)), mean(points.slice(third, 2 * third)), mean(points.slice(2 * third))];
    return parts;
  };
  const [a, b, c] = from(points[0]);
  const [f, e, d] = from(points[points.length - 1]);
  return (a < b * 0.85 && b < c * 0.95) || (d < e * 0.85 && e < f * 0.95);
}

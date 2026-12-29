/** Lines that look drawn by hand. The same seed always gives the same line, so the server and the browser agree. */
type Point = readonly [x: number, y: number];

const wobble = (seed: number) => {
  const n = Math.sin(seed * 127.1) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
};
const near = ([x, y]: Point, seed: number, by: number) => `${(x + wobble(seed) * by).toFixed(1)} ${(y + wobble(seed + 0.5) * by).toFixed(1)}`;

export const roughLine = (a: Point, b: Point, seed = 1, by = 5) => {
  const middle: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return `M${near(a, seed, by)}Q${near(middle, seed + 1, by * 1.6)} ${near(b, seed + 2, by)}`;
};
/** Four strokes that miss the corners a little. */
export const roughBox = (x: number, y: number, w: number, h: number, seed = 1, by = 5) =>
  [
    roughLine([x - by, y], [x + w + by, y], seed, by),
    roughLine([x + w, y - by], [x + w, y + h + by], seed + 3, by),
    roughLine([x + w + by, y + h], [x - by, y + h], seed + 6, by),
    roughLine([x, y + h + by], [x, y - by], seed + 9, by),
  ].join('');
/** A scribble that stands for a line of text. */
export const scribble = (x: number, y: number, w: number, seed = 1) => {
  const steps = Math.round(w / 13);
  return `M${x} ${y}${Array.from({ length: steps }, (_, i) => `q6 ${(i % 2 ? 1 : -1) * (13 + wobble(seed + i) * 6)} 13 0`).join('')}`;
};

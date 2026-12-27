type Point = { x: number; y: number };

const STEPS = 12;
const SPEED = 0.75; // px per ms

/** A smooth curve through the points (Catmull-Rom). */
const curve = (points: Point[]) =>
  points.slice(1).flatMap((to, i) => {
    const from = points[i];
    const before = points[i - 1] ?? from;
    const after = points[i + 2] ?? to;
    const at = (axis: 'x' | 'y', t: number) =>
      0.5 *
      (2 * from[axis] +
        (to[axis] - before[axis]) * t +
        (2 * before[axis] - 5 * from[axis] + 4 * to[axis] - after[axis]) * t ** 2 +
        (3 * from[axis] - before[axis] - 3 * to[axis] + after[axis]) * t ** 3);
    return Array.from({ length: STEPS }, (_, step) => ({ x: at('x', (step + 1) / STEPS), y: at('y', (step + 1) / STEPS) }));
  });

/**
 * Flies the broom once past every item, row after row and back and forth.
 * Each item gets `--at`, the moment in which the broom reaches it.
 */
export function sweep(broom: HTMLElement, list: HTMLElement) {
  const items = [...list.children].filter((item): item is HTMLElement => item instanceof HTMLElement);
  const centres = items.map((item) => ({
    item,
    x: item.offsetLeft + item.offsetWidth / 2,
    y: item.offsetTop + item.offsetHeight / 2,
  }));
  const rows: (typeof centres)[] = [];
  for (const centre of centres) {
    const row = rows.at(-1);
    if (row && Math.abs(row[0].y - centre.y) < centre.item.offsetHeight / 2) row.push(centre);
    else rows.push([centre]);
  }
  const stops = rows.flatMap((row, i) => (i % 2 ? row.reverse() : row));

  const width = list.offsetWidth;
  const outside = 200;
  const edge = (stop: Point) => ({ x: stop.x < width / 2 ? -outside : width + outside, y: stop.y });
  const start = edge(stops[0]);
  const path = [start, ...curve([start, ...stops, edge(stops[stops.length - 1])])];

  let length = 0;
  const lengths = path.map((point, i) => (length += i ? Math.hypot(point.x - path[i - 1].x, point.y - path[i - 1].y) : 0));
  const duration = Math.min(4500, Math.max(2200, length / SPEED));
  stops.forEach(({ item }, i) => item.style.setProperty('--at', `${Math.round((lengths[(i + 1) * STEPS] / length) * duration)}ms`));

  return broom.animate(
    path.map(({ x, y }, i) => ({
      offset: lengths[i] / length,
      // The brush sways from side to side on its way.
      transform: `translate(${x}px, ${y}px) rotate(${Math.sin(lengths[i] / 45) * 16}deg)`,
      opacity: 1,
    })),
    duration,
  );
}

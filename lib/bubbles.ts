type Bubble = {
  item: HTMLElement;
  /** The middle of the bubble in the page layout, before it moves. */
  home: { x: number; y: number };
  x: number;
  y: number;
  r: number;
  /** Direction in radians, and speed in px per second. */
  angle: number;
  speed: number;
  cruise: number;
  /** The moment, in ms from the start, in which it takes off. */
  from: number;
};
type Rect = { left: number; top: number; right: number; bottom: number };

const CRUISE = [24, 40];
/** A hit throws a bubble at this many times its usual speed, and it calms down from there. */
const HIT = 3;
const CALM_SECONDS = 1.1;
/** From this distance to the cursor a bubble slows down, so it can be caught. */
const NEAR = 110;

const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Lets the bubbles drift all over the box. They bounce off its edges, off each other and off the solid elements.
 * A bubble with `data-popped` stays where it is, and `data-paused` on the box stops them all.
 * With `wait`, each one takes off when the broom reaches it (`--at`). Returns a function that puts them back.
 */
export function floatBubbles(box: HTMLElement, items: HTMLElement[], solids: HTMLElement[], wait: boolean) {
  let width = 0;
  let height = 0;
  let walls: Rect[] = [];
  let mouse: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;
  let clock = 0;

  const bubbles: Bubble[] = items.map((item) => {
    const cruise = between(CRUISE[0], CRUISE[1]);
    return {
      item,
      home: { x: 0, y: 0 },
      x: NaN,
      y: NaN,
      r: 0,
      angle: between(0, Math.PI * 2),
      speed: cruise * HIT,
      cruise,
      from: wait ? parseFloat(item.style.getPropertyValue('--at')) || 0 : 0,
    };
  });

  const measure = () => {
    const outer = box.getBoundingClientRect();
    const scale = { x: width ? outer.width / width : 1, y: height ? outer.height / height : 1 };
    width = outer.width;
    height = outer.height;
    const widest = Math.max(...items.map((item) => item.offsetWidth));
    walls = solids.map((solid) => {
      const rect = solid.getBoundingClientRect();
      // Where no bubble fits beside it, it closes the whole row.
      const full = rect.left - outer.left < widest;
      return {
        left: full ? -1e4 : rect.left - outer.left,
        right: full ? 1e4 : rect.right - outer.left,
        top: rect.top - outer.top,
        bottom: rect.bottom - outer.top,
      };
    });
    const parent = items[0].offsetParent!.getBoundingClientRect();
    for (const bubble of bubbles) {
      const { item } = bubble;
      bubble.r = item.offsetWidth / 2;
      bubble.home = {
        x: parent.left - outer.left + item.offsetLeft + bubble.r,
        y: parent.top - outer.top + item.offsetTop + bubble.r,
      };
      if (Number.isNaN(bubble.x)) Object.assign(bubble, bubble.home);
      else {
        bubble.x *= scale.x;
        bubble.y *= scale.y;
      }
    }
  };

  const fixed = (bubble: Bubble) => clock < bubble.from || bubble.item.hasAttribute('data-popped');

  /** Throws the bubble away from what it met, never at exactly the same angle. */
  const hit = (bubble: Bubble, nx: number, ny: number) => {
    const vx = Math.cos(bubble.angle);
    const vy = Math.sin(bubble.angle);
    const into = vx * nx + vy * ny;
    if (into >= 0) return;
    const x = vx - 2 * into * nx;
    const y = vy - 2 * into * ny;
    const normal = Math.atan2(ny, nx);
    let turn = Math.atan2(y, x) + between(-0.45, 0.45) - normal;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    // Always clearly away from the wall, so it does not slide along it.
    bubble.angle = normal + Math.max(-1.25, Math.min(1.25, turn));
    bubble.speed = bubble.cruise * HIT;
  };

  const bounce = (bubble: Bubble) => {
    const { r } = bubble;
    for (const wall of walls) {
      const dx = bubble.x - Math.max(wall.left, Math.min(wall.right, bubble.x));
      const dy = bubble.y - Math.max(wall.top, Math.min(wall.bottom, bubble.y));
      const distance = Math.hypot(dx, dy);
      if (distance >= r) continue;
      if (!distance) {
        // Its middle is inside, which only a new screen size can cause.
        bubble.y = wall.bottom < height / 2 ? wall.bottom + r : wall.top - r;
        continue;
      }
      bubble.x += (dx / distance) * (r - distance);
      bubble.y += (dy / distance) * (r - distance);
      hit(bubble, dx / distance, dy / distance);
    }
    if (bubble.x < r) hit(bubble, 1, 0);
    else if (bubble.x > width - r) hit(bubble, -1, 0);
    if (bubble.y < r) hit(bubble, 0, 1);
    else if (bubble.y > height - r) hit(bubble, 0, -1);
    bubble.x = Math.max(r, Math.min(width - r, bubble.x));
    bubble.y = Math.max(r, Math.min(height - r, bubble.y));
  };

  const meet = (a: Bubble, b: Bubble) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx, dy) || 1;
    const overlap = a.r + b.r - distance;
    if (overlap <= 0) return;
    const nx = dx / distance;
    const ny = dy / distance;
    const still = { a: fixed(a), b: fixed(b) };
    if (still.a && still.b) return;
    const share = still.a || still.b ? overlap : overlap / 2;
    if (!still.a) {
      a.x -= nx * share;
      a.y -= ny * share;
      hit(a, -nx, -ny);
    }
    if (!still.b) {
      b.x += nx * share;
      b.y += ny * share;
      hit(b, nx, ny);
    }
  };

  const tick = (time: number) => {
    frame = requestAnimationFrame(tick);
    const seconds = Math.min(0.05, (time - last) / 1000);
    last = time;
    if (box.hasAttribute('data-paused')) return;
    clock += seconds * 1000;
    // While a logo is open, the others almost stop behind it.
    const pace = bubbles.some(({ item }) => item.hasAttribute('data-popped')) ? 0.2 : 1;
    const outer = mouse && box.getBoundingClientRect();
    for (const bubble of bubbles) {
      if (fixed(bubble)) continue;
      const gap = mouse && outer ? Math.hypot(mouse.x - outer.left - bubble.x, mouse.y - outer.top - bubble.y) - bubble.r : NEAR;
      const step = bubble.speed * seconds * pace * Math.max(0.2, Math.min(1, gap / NEAR));
      bubble.speed += (bubble.cruise - bubble.speed) * (1 - Math.exp(-seconds / CALM_SECONDS));
      bubble.x += Math.cos(bubble.angle) * step;
      bubble.y += Math.sin(bubble.angle) * step;
    }
    bubbles.forEach((a, i) => bubbles.slice(i + 1).forEach((b) => meet(a, b)));
    for (const bubble of bubbles) {
      if (!fixed(bubble)) bounce(bubble);
      bubble.item.style.transform = `translate(${(bubble.x - bubble.home.x).toFixed(2)}px, ${(bubble.y - bubble.home.y).toFixed(2)}px)`;
    }
  };

  const onMove = (event: PointerEvent) => {
    mouse = event.pointerType === 'mouse' ? { x: event.clientX, y: event.clientY } : null;
  };
  const onLeave = () => {
    mouse = null;
  };
  box.addEventListener('pointermove', onMove);
  box.addEventListener('pointerleave', onLeave);
  const sizes = new ResizeObserver(measure);
  sizes.observe(box);
  measure();
  const view = new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (isIntersecting) frame = requestAnimationFrame(tick);
  });
  view.observe(box);

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    view.disconnect();
    box.removeEventListener('pointermove', onMove);
    box.removeEventListener('pointerleave', onLeave);
    items.forEach((item) => item.style.removeProperty('transform'));
  };
}

/**
 * Izbushka, the witch's hut from Russian tales. It sits with its back to you, stands up on chicken legs,
 * turns around, sits down like a hen on her eggs and opens the door.
 * An original drawing on a 2D canvas: a small 3D model, projected by hand.
 */

export type HutColors = { bg: string; yellow: string; purple: string; grey: string; white: string };
type Point = readonly [x: number, y: number, z: number];
type Flat = [x: number, y: number];

/** The size of the drawing in hut units. The ground is GROUND units above the bottom edge. */
export const HUT_WIDTH = 3.5;
export const HUT_HEIGHT = 4.9;
const GROUND = 0.62;

/** Seconds from the start: [from, to] of each step. */
const STEPS = {
  wake: [0.35, 0.7],
  crouch: [0.55, 0.85],
  rise: [0.8, 1.5],
  turn: [1.6, 3.4],
  lower: [3.6, 4.2],
  nestle: [4.1, 4.9],
  open: [4.7, 5.2],
} as const;
export const HUT_SECONDS = 5.3;
/** The hut stands with its back to us here. A full circle passes through this moment. */
export const HUT_BACK = STEPS.turn[0];

const W = 0.78;
const D = 0.72;
const WALL = 1.02;
const ROOF = 0.92;
const EAVE = 0.27;
const SIT = 0.1;
const STAND = 1.28;
const LEG = 0.74;
/** The feet stand a little forward, so the toes peek out when the hut sits. */
const FOOT = 0.24;
const PITCH = 0.2;
const COS = Math.cos(PITCH);
const SIN = Math.sin(PITCH);
/** The hut ends a little to the side, so two walls are seen. */
const END_YAW = -0.5;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (2 - 2 * n) ** 3 / 2);
const easeOutBack = (n: number) => 1 + 2.2 * (n - 1) ** 3 + 1.2 * (n - 1) ** 2;
const mix = (a: number, b: number, n: number) => a + (b - a) * n;

/** Everything that moves, at a moment of the story. With away, the hut turns its back by going on around, not by going back. */
function pose(time: number, away: boolean) {
  const half = away ? -Math.PI : Math.PI;
  const step = (name: keyof typeof STEPS) => clamp((time - STEPS[name][0]) / (STEPS[name][1] - STEPS[name][0]));
  const turn = step('turn');
  const nestle = step('nestle');
  const base =
    mix(SIT, STAND, easeOutBack(step('rise'))) - (STAND - SIT) * easeInOut(step('lower')) - 0.07 * Math.sin(Math.PI * step('crouch'));
  /** Two steps for each foot. A foot is in the air for its part of the turn, and stands still in the others. */
  const foot = (side: number) => {
    const first = side < 0 ? 0 : 0.25;
    const strides = [first, first + 0.5].map((from) => clamp((turn - from) / 0.25));
    return {
      yaw: END_YAW + half * (1 - strides.reduce((sum, n) => sum + easeInOut(n) / 2, 0)),
      lift: strides.reduce((sum, n) => sum + 0.3 * Math.sin(Math.PI * n), 0),
    };
  };
  return {
    base: base + 0.05 * Math.abs(Math.sin(turn * Math.PI * 4)),
    yaw: END_YAW + half * (1 - mix(turn, easeInOut(turn), 0.35)),
    roll: 0.05 * Math.sin(turn * Math.PI * 4) * Math.sin(turn * Math.PI) + 0.06 * Math.sin(nestle * Math.PI * 5) * (1 - nestle),
    light: step('wake'),
    door: easeInOut(step('open')),
    feet: { '-1': foot(-1), '1': foot(1) },
    smoke: time - STEPS.wake[0],
  };
}

export function drawHut(ctx: CanvasRenderingContext2D, width: number, time: number, color: HutColors, smoky = true, away = false) {
  const u = width / HUT_WIDTH;
  const now = pose(time, away);

  const spin = ([x, y, z]: Point, yaw: number): Point => [
    x * Math.cos(yaw) + z * Math.sin(yaw),
    y,
    z * Math.cos(yaw) - x * Math.sin(yaw),
  ];
  const flat = ([x, y, z]: Point): Flat => [x * u, (z * SIN - y * COS) * u];
  /** A point of the house. The walls open a little towards the roof, and the whole house leans. */
  const at = (x: number, y: number, z: number): Flat => {
    const wide = 0.9 + 0.12 * Math.min(1, y / WALL);
    return flat(spin([x * wide + 0.05 * y * y, y + now.base, z * wide], now.yaw));
  };
  const trace = (points: Flat[], close = true) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (close) ctx.closePath();
  };
  const fill = (points: Flat[], paint: string) => {
    trace(points);
    ctx.fillStyle = paint;
    ctx.fill();
  };
  const line = (points: Flat[], paint: string, thick: number, close = false) => {
    trace(points, close);
    ctx.strokeStyle = paint;
    ctx.lineWidth = thick * u;
    ctx.stroke();
  };
  /** Whether a side of the house looks at us. */
  const seen = (x: number, z: number) => spin([x, 0, z], now.yaw)[2] > 0.02;

  ctx.save();
  ctx.clearRect(0, 0, width, (width * HUT_HEIGHT) / HUT_WIDTH);
  ctx.translate(width / 2, (HUT_HEIGHT - GROUND) * u);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // The shadow, and the light that falls out of the door
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = color.grey;
  ctx.beginPath();
  ctx.ellipse(0, 0.04 * u, mix(1.25, 0.95, clamp(now.base / STAND)) * u, 0.27 * u, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  if (now.door > 0) {
    const reach = D + 0.25 + 0.75 * now.door;
    ctx.globalAlpha = 0.3 * now.door;
    fill([at(-0.25, -SIT, D), at(0.25, -SIT, D), at(0.55, -SIT, reach), at(-0.55, -SIT, reach)], color.yellow);
    ctx.globalAlpha = 1;
  }

  // Legs, the far one first
  const sides = ([-1, 1] as const).toSorted((a, b) => spin([a, 0, 0], now.yaw)[2] - spin([b, 0, 0], now.yaw)[2]);
  for (const side of sides) {
    const { yaw, lift } = now.feet[side];
    const hip = spin([side * 0.36, now.base + 0.08, 0], now.yaw);
    const heel = spin([side * 0.36, lift + 0.05, FOOT], yaw);
    const back = spin([0, 0, -1], (yaw + now.yaw) / 2);
    const gap = Math.hypot(hip[0] - heel[0], hip[1] - heel[1], hip[2] - heel[2]);
    const bend = Math.sqrt(Math.max(0, LEG ** 2 - (gap / 2) ** 2)) * clamp((now.base - SIT) * 3);
    const joint: Point = [(hip[0] + heel[0]) / 2 + back[0] * bend, (hip[1] + heel[1]) / 2 + 0.05, (hip[2] + heel[2]) / 2 + back[2] * bend];
    const [h, j, f] = [flat(hip), flat(joint), flat(heel)];

    line([j, f], color.yellow, 0.13);
    // The feathered thigh gets thinner towards the joint
    const long = Math.hypot(j[0] - h[0], j[1] - h[1]) || 1;
    const across: Flat = [((h[1] - j[1]) / long) * u, ((j[0] - h[0]) / long) * u];
    const beside = (p: Flat, n: number): Flat => [p[0] + across[0] * n, p[1] + across[1] * n];
    if (bend > 0) {
      fill([beside(h, 0.25), beside(j, 0.085), beside(j, -0.085), beside(h, -0.25)], color.yellow);
      ctx.beginPath();
      ctx.arc(...j, 0.1 * u, 0, Math.PI * 2);
      ctx.fill();
      for (const n of [0.35, 0.55, 0.75]) {
        const p: Flat = [mix(h[0], j[0], n), mix(h[1], j[1], n)];
        const q: Flat = [mix(h[0], j[0], n + 0.09), mix(h[1], j[1], n + 0.09)];
        line([beside(p, 0.09 * (1.4 - n)), q, beside(p, -0.09 * (1.4 - n))], color.bg, 0.025);
      }
      for (const n of [0.3, 0.5, 0.7]) {
        const p: Flat = [mix(j[0], f[0], n), mix(j[1], f[1], n)];
        line([[p[0] - 0.045 * u, p[1]], [p[0] + 0.045 * u, p[1] + 0.02 * u]], color.bg, 0.022);
      }
    }
    for (const [x, z] of [[-0.24, 0.42], [0, 0.52], [0.24, 0.42], [0, -0.24]]) {
      const droop = lift * 0.35;
      const toe = spin([side * 0.36 + x, lift + 0.03 - droop, FOOT + z], yaw);
      const knuckle = spin([side * 0.36 + x * 0.55, lift + 0.1, FOOT + z * 0.55], yaw);
      const claw = spin([side * 0.36 + x * 1.25, lift - droop, FOOT + z * 1.22], yaw);
      line([flat(toe), flat(claw)], color.white, 0.055);
      line([f, flat(knuckle), flat(toe)], color.yellow, 0.095);
    }
  }

  // The house tilts around the middle of its floor
  const [floorX, floorY] = at(0, 0, 0);
  ctx.translate(floorX, floorY);
  ctx.rotate(now.roll);
  ctx.translate(-floorX, -floorY);

  const drop = (EAVE * ROOF) / W;
  const slope = (side: number): Flat[] => [
    at(0, WALL + ROOF, -D - EAVE),
    at(0, WALL + ROOF - 0.09, 0),
    at(0, WALL + ROOF, D + EAVE),
    at(side * (W + EAVE), WALL - drop, D + EAVE),
    at(side * (W + EAVE), WALL - drop, -D - EAVE),
  ];
  const chimney = () => {
    const [x, z, s, low, high] = [0.42, -0.25, 0.14, WALL + 0.25, WALL + ROOF + 0.32];
    const box = (half: number, from: number, to: number, paint: string) => {
      for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (!seen(nx, nz)) continue;
        const corner = (k: number, y: number) => at(x + nx * half + nz * k * half, y, z + nz * half + nx * k * half);
        const face = [corner(-1, from), corner(1, from), corner(1, to), corner(-1, to)];
        fill(face, paint);
        line(face, color.bg, 0.02, true);
      }
      fill([at(x - half, to, z - half), at(x + half, to, z - half), at(x + half, to, z + half), at(x - half, to, z + half)], color.bg);
    };
    for (let i = 0; smoky && i < 4; i++) {
      const age = now.smoke - 0.2 - i * 0.55;
      if (age < 0 || age > 2.2) continue;
      const [px, py] = at(x, high + 0.1, z);
      ctx.globalAlpha = 0.5 * (1 - age / 2.2) * clamp(age * 5);
      ctx.fillStyle = color.white;
      ctx.beginPath();
      ctx.arc(px + Math.sin(age * 3 + i) * 0.1 * u, py - age * 0.3 * u, (0.07 + age * 0.06) * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    box(s, low, high, color.grey);
    box(s + 0.05, high - 0.02, high + 0.09, color.white);
  };

  // The roof side that faces away shows only its underside
  const roofSides = ([-1, 1] as const).toSorted((a, b) => spin([a, 0, 0], now.yaw)[2] - spin([b, 0, 0], now.yaw)[2]);
  const isSeen = (side: number) => {
    const [, , toward] = spin([side * ROOF, 0, 0], now.yaw);
    return toward * COS + W * SIN > 0;
  };
  for (const side of roofSides) {
    if (isSeen(side)) continue;
    if (side === 1) chimney();
    fill(slope(side), color.grey);
  }

  // Walls of logs
  const lit = now.light > 0.5 ? color.yellow : color.bg;
  for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
    if (!seen(nx, nz)) continue;
    const half = nx ? D : W;
    /** A point of this wall: k runs along it, from left to right as we look at it. */
    const on = (k: number, y: number, out = 0): Flat => at(nx * (W + out) + nz * k, y, nz * (D + out) - nx * k);
    const wall = [on(-half, 0), on(half, 0), on(half, WALL)];
    if (nz) wall.push(on(0, WALL + ROOF));
    wall.push(on(-half, WALL));
    fill(wall, color.purple);
    for (let y = 0.17; y < WALL + (nz ? ROOF : 0); y += 0.17) {
      const reach = y < WALL ? half : (half * (WALL + ROOF - y)) / ROOF;
      line([on(-reach, y), on(reach, y)], color.bg, 0.025);
    }
    line(wall, color.white, 0.028, true);

    const pane = (k: number, y: number, w: number, h: number) => {
      const frame = [on(k - w, y - h, 0.02), on(k + w, y - h, 0.02), on(k + w, y + h, 0.02), on(k - w, y + h, 0.02)];
      fill(frame, lit);
      line([on(k, y - h, 0.02), on(k, y + h, 0.02)], color.white, 0.035);
      line([on(k - w, y, 0.02), on(k + w, y, 0.02)], color.white, 0.035);
      line(frame, color.white, 0.06, true);
    };
    const round = (y: number, r: number) => {
      const ring = Array.from({ length: 20 }, (_, i) => on(r * Math.cos((i * Math.PI) / 10), y + r * Math.sin((i * Math.PI) / 10), 0.02));
      fill(ring, lit);
      line([on(0, y - r, 0.02), on(0, y + r, 0.02)], color.white, 0.03);
      line([on(-r, y, 0.02), on(r, y, 0.02)], color.white, 0.03);
      line(ring, color.white, 0.055, true);
    };

    if (nx) {
      pane(0, 0.46, 0.21, 0.2);
      // Shutters
      for (const k of [-0.36, 0.36]) {
        const board = [on(k - 0.1, 0.24, 0.03), on(k + 0.1, 0.24, 0.03), on(k + 0.1, 0.68, 0.03), on(k - 0.1, 0.68, 0.03)];
        fill(board, color.yellow);
        line([on(k - 0.1, 0.38, 0.03), on(k + 0.1, 0.54, 0.03)], color.bg, 0.025);
      }
    } else if (nz < 0) {
      // The back: one round window, and the witch's broom leaning on the wall
      round(1.14, 0.17);
      line([on(0.3, 0.32, 0.05), on(0.1, 0.94, 0.05)], color.white, 0.05);
      fill([on(0.26, 0.36, 0.05), on(0.35, 0.39, 0.05), on(0.52, 0.03, 0.05), on(0.22, 0, 0.05)], color.yellow);
      line([on(0.31, 0.27, 0.05), on(0.29, 0.03, 0.05)], color.bg, 0.02);
      line([on(0.34, 0.27, 0.05), on(0.41, 0.04, 0.05)], color.bg, 0.02);
    } else {
      round(1.28, 0.15);
      const [k, top] = [0.26, 0.8];
      const arch = (left: number, right: number, out: (k: number) => number): Flat[] => [
        on(left, 0.02, out(left)),
        on(right, 0.02, out(right)),
        on(right, top - 0.12, out(right)),
        on(mix(left, right, 0.72), top, out(mix(left, right, 0.72))),
        on(mix(left, right, 0.28), top, out(mix(left, right, 0.28))),
        on(left, top - 0.12, out(left)),
      ];
      const hole = arch(-k, k, () => 0.02);
      fill(hole, lit);
      line(hole, color.white, 0.075, true);
      // The door turns on its hinge, on the left
      const angle = now.door * 1.9;
      const edge = -k + 2 * k * Math.cos(angle);
      const door = arch(-k, edge, (at) => 0.03 + ((at + k) / (edge + k || 1)) * 2 * k * Math.sin(angle));
      fill(door, color.white);
      line(door, color.bg, 0.03, true);
      const knob = mix(-k, edge, 0.8);
      ctx.fillStyle = color.bg;
      ctx.beginPath();
      ctx.arc(...on(knob, 0.38, 0.05 + 0.8 * 2 * k * Math.sin(angle)), 0.04 * u, 0, Math.PI * 2);
      ctx.fill();
      // A doorstep
      const stepTop = [on(-0.38, 0.03, 0), on(0.38, 0.03, 0), on(0.38, 0.03, 0.24), on(-0.38, 0.03, 0.24)];
      const stepFront = [on(-0.38, 0.03, 0.24), on(0.38, 0.03, 0.24), on(0.38, -0.06, 0.24), on(-0.38, -0.06, 0.24)];
      if (now.door === 0) fill(stepTop, color.white);
      fill(stepFront, color.grey);
    }
  }

  // Ends of the logs, at the corners that we see
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    if (!seen(x, 0) && !seen(0, z)) continue;
    for (let y = 0.085; y < WALL - 0.1; y += 0.17) {
      ctx.fillStyle = color.white;
      ctx.beginPath();
      ctx.arc(...at(x * (W + 0.03), y, z * (D + 0.03)), 0.066 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color.purple;
      ctx.beginPath();
      ctx.arc(...at(x * (W + 0.03), y, z * (D + 0.03)), 0.03 * u, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // The roof, with uneven boards
  for (const side of roofSides) {
    if (!isSeen(side)) continue;
    fill(slope(side), color.yellow);
    const down = (n: number, z: number) => at(side * (W + EAVE) * n, WALL + ROOF - (ROOF + drop) * n - 0.09 * (1 - n) * (1 - Math.abs(z)), z);
    const long = D + EAVE;
    for (const n of [0.27, 0.52, 0.77]) {
      line([down(n, -long), down(n, long)], color.bg, 0.028);
    }
    [0, 0.27, 0.52, 0.77].forEach((n, row) => {
      for (let z = -long + 0.16 + (row % 2) * 0.17; z < long - 0.05; z += 0.36) {
        line([down(n + 0.02, z), down(Math.min(n + 0.23, 1), z + 0.03)], color.bg, 0.022);
      }
    });
    if (side === 1) chimney();
  }
  // Carved boards along the gable that we see
  for (const nz of [1, -1]) {
    if (!seen(0, nz)) continue;
    const z = nz * (D + EAVE);
    const low = WALL - drop;
    line([at(-W - EAVE - 0.05, low - 0.06, z), at(0.07, WALL + ROOF + 0.08, z)], color.white, 0.1);
    line([at(W + EAVE + 0.05, low - 0.06, z), at(-0.07, WALL + ROOF + 0.08, z)], color.white, 0.1);
  }
  ctx.restore();
}

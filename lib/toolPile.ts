import type Matter from 'matter-js';

/** How long a tag may keep turning itself upright, in milliseconds. After that the pile rests. */
const UPRIGHT_FOR = 6000;
const STEP = 1000 / 60;
const MAX_SPEED = 28;
const CLICK = 6;

/** The angle between -180 and 180 degrees, in radians. */
const turn = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle));

/**
 * Lets the tags fall from where they stand, onto the words of the title and the floor.
 * They can be grabbed and thrown, and a click makes one hop. Tags turn upright, so they stay readable.
 * Returns a function that stops everything and puts the tags back.
 */
export async function dropTags(stage: HTMLElement, tags: HTMLElement[], solids: HTMLElement[]) {
  const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = (await import('matter-js')).default;
  const box = stage.getBoundingClientRect();
  const engine = Engine.create({ enableSleeping: true });
  const fixed = { isStatic: true, friction: 0.6 };
  const wall = 400;
  const inside = (el: HTMLElement) => {
    const { left, top, width, height } = el.getBoundingClientRect();
    return { x: left - box.left + width / 2, y: top - box.top + height / 2, width, height };
  };

  const starts = tags.map(inside);
  const bodies = starts.map(({ x, y, width, height }) =>
    Bodies.rectangle(x, y, width, height, {
      chamfer: { radius: height / 2 - 1 },
      restitution: 0.35,
      friction: 0.4,
      frictionAir: 0.012,
      angle: (Math.random() - 0.5) * 0.3,
    }),
  );
  // A push outwards, so that most tags slide off the title and reach the floor.
  bodies.forEach((body) => Body.setVelocity(body, { x: (body.position.x / box.width - 0.5) * 34 + (Math.random() - 0.5) * 8, y: -Math.random() * 7 }));
  const words = solids.map(inside);
  // On a phone the title fills the box. The tags then fall past it, or they would all stay on top.
  const roomBeside = words.reduce((sum, { width }) => sum + width, 0) < box.width * 0.6;
  Composite.add(engine.world, [
    ...bodies,
    ...(roomBeside ? words : []).map(({ x, y, width, height }) => {
      // The letters are lower than their line.
      return Bodies.rectangle(x, y, width, height * 0.72, { isStatic: true, friction: 0.02, restitution: 0.5 });
    }),
    Bodies.rectangle(box.width / 2, box.height + wall / 2, box.width + wall * 2, wall, fixed),
    Bodies.rectangle(box.width / 2, -wall / 2, box.width + wall * 2, wall, fixed),
    Bodies.rectangle(-wall / 2, box.height / 2, wall, box.height + wall * 2, fixed),
    Bodies.rectangle(box.width + wall / 2, box.height / 2, wall, box.height + wall * 2, fixed),
  ]);

  let frame = 0;
  let last = 0;
  let rest = 0;
  let touched = performance.now();
  let held: { id: number; body: Matter.Body; line: Matter.Constraint; x: number; y: number; moved: boolean } | null = null;

  const update = () => {
    const upright = performance.now() - touched < UPRIGHT_FOR;
    for (const body of bodies) {
      if (body.isSleeping) continue;
      const angle = turn(body.angle);
      if (upright && Math.abs(angle) > 0.35) Body.setAngularVelocity(body, body.angularVelocity * 0.96 - angle * 0.006);
      if (body.speed > MAX_SPEED) Body.setSpeed(body, MAX_SPEED);
    }
    Engine.update(engine, STEP);
  };
  const paint = () =>
    bodies.forEach(({ position, angle }, i) => {
      tags[i].style.transform = `translate(${(position.x - starts[i].x).toFixed(1)}px, ${(position.y - starts[i].y).toFixed(1)}px) rotate(${angle.toFixed(3)}rad)`;
    });
  const tick = (time: number) => {
    rest = Math.min(rest + time - last, 50);
    last = time;
    for (; rest >= STEP; rest -= STEP) update();
    paint();
    frame = !held && bodies.every((body) => body.isSleeping) ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    touched = performance.now();
    bodies.forEach((body) => Sleeping.set(body, false));
    if (frame) return;
    last = touched;
    frame = requestAnimationFrame(tick);
  };

  const at = (e: PointerEvent) => {
    const { left, top } = stage.getBoundingClientRect();
    return { x: e.clientX - left, y: e.clientY - top };
  };
  const onDown = (e: PointerEvent) => {
    const index = tags.findIndex((tag) => tag.contains(e.target as Node));
    if (index < 0 || held || !e.isPrimary || e.button !== 0) return;
    const body = bodies[index];
    const point = at(e);
    const line = Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
      length: 0,
      stiffness: 0.12,
      damping: 0.1,
    });
    held = { id: e.pointerId, body, line, ...point, moved: false };
    tags[index].setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== held?.id) return;
    const point = at(e);
    if (!held.moved) {
      if (Math.hypot(point.x - held.x, point.y - held.y) < CLICK) return;
      held.moved = true;
      Composite.add(engine.world, held.line);
    }
    held.line.pointA = point;
    wake();
  };
  const onEnd = (e: PointerEvent) => {
    if (e.pointerId !== held?.id) return;
    const { body, line, moved } = held;
    held = null;
    if (moved) Composite.remove(engine.world, line);
    // The browser cancels a touch that turns into a scroll of the page.
    else if (e.type === 'pointercancel') return;
    wake();
    if (!moved) Body.setVelocity(body, { x: (Math.random() - 0.5) * 5, y: -9 });
  };
  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerup', onEnd);
  stage.addEventListener('pointercancel', onEnd);
  wake();

  return () => {
    cancelAnimationFrame(frame);
    stage.removeEventListener('pointerdown', onDown);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerup', onEnd);
    stage.removeEventListener('pointercancel', onEnd);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    tags.forEach((tag) => tag.style.removeProperty('transform'));
  };
}

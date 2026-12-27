/**
 * Folds a letter on the page into a paper plane and flies it off the screen.
 * The idea comes from "Paper Plane" by Aashir Zayd (21st.dev). This is our own version, on a 2D canvas.
 */

type Point = { x: number; y: number; z: number };
type Flat = [u: number, y: number];

const PAPER = '#ffffff';
const BACK = '#ffcc00';
/** Milliseconds from the start: [from, to] of each step. */
const STEPS = {
  lift: [0, 500],
  corners: [350, 1050],
  half: [1000, 1500],
  wings: [1450, 1950],
  windUp: [1950, 2350],
  launch: [2350, 3300],
} as const;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Draws the letter as it looks now: the paper, its images and everything written on it. */
function photograph(letter: HTMLElement, scale: number) {
  const box = letter.getBoundingClientRect();
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, box.width, box.height);

  for (const el of letter.querySelectorAll<HTMLElement>('[data-ink]')) {
    const rect = el.getBoundingClientRect();
    const x = rect.left - box.left;
    const y = rect.top - box.top;
    const css = getComputedStyle(el);
    if (el instanceof HTMLImageElement) {
      ctx.fillStyle = css.backgroundColor;
      ctx.fillRect(x, y, rect.width, rect.height);
      const size = Math.min(rect.width, rect.height) * 0.6;
      if (el.complete && el.naturalWidth) ctx.drawImage(el, x + (rect.width - size) / 2, y + (rect.height - size) / 2, size, size);
      continue;
    }
    const line = parseFloat(css.lineHeight) || parseFloat(css.fontSize) * 1.5;
    if (el instanceof HTMLTextAreaElement) {
      ctx.fillStyle = 'rgb(29 29 29 / 0.2)';
      for (let at = line; at <= rect.height; at += line) ctx.fillRect(x, y + at - 1, rect.width, 1);
    }
    const rtl = css.direction === 'rtl';
    ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    ctx.fillStyle = css.color;
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const text = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el.value : (el.textContent ?? '');
    let top = y + line / 2;
    const write = (words: string) => {
      if (top < y + rect.height) ctx.fillText(words, rtl ? x + rect.width : x, top);
      top += line;
    };
    for (const paragraph of text.split('\n')) {
      let row = '';
      for (const word of paragraph.split(' ')) {
        const longer = row ? `${row} ${word}` : word;
        if (row && ctx.measureText(longer).width > rect.width) {
          write(row);
          row = word;
        } else row = longer;
      }
      write(row);
    }
  }
  return canvas;
}

/** Resolves when the plane takes off. The canvas removes itself once the plane is gone. */
export function flyLetter(letter: HTMLElement, forward: 1 | -1): Promise<void> {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const photo = photograph(letter, ratio);
  const box = letter.getBoundingClientRect();
  const view = { width: document.documentElement.clientWidth, height: window.innerHeight };

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = view.width * ratio;
  canvas.height = view.height * ratio;
  canvas.style.cssText = `position:fixed;top:0;left:0;width:${view.width}px;height:${view.height}px;pointer-events:none;z-index:30`;
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;

  const start = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  // The folding happens where it can be seen, also when the letter is taller than the screen.
  const stage = { x: start.x, y: Math.min(Math.max(start.y, view.height * 0.45), view.height * 0.55) };
  const sheet = box.width * 1.7;
  const size = Math.min(1, (view.height * 0.75) / sheet, (view.width * 0.8) / box.width);
  const half = box.width / 2;
  const crease = half * 0.36;

  const draw = (now: number) => {
    const step = (name: keyof typeof STEPS) => {
      const [from, to] = STEPS[name];
      return Math.min(Math.max((now - from) / (to - from), 0), 1);
    };
    const lift = easeInOut(step('lift'));
    const closing = easeInOut(step('half'));
    const opening = easeInOut(step('wings'));
    const windUp = easeInOut(step('windUp'));
    const launch = step('launch') ** 2.2;

    // Every letter becomes a sheet of the same proportions, so every plane has the same shape.
    const height = mix(box.height, sheet, lift);
    const corner = [step('corners') / 0.8, (step('corners') - 0.2) / 0.8].map((t) => Math.PI * easeInOut(Math.min(Math.max(t, 0), 1)));
    const halfAngle = 1.5 * closing;
    const wingAngle = 1.38 * opening;

    // The model turns to show its folds, then points at the sky.
    const heading = forward * mix(0, 0.95, opening) + forward * -0.12 * windUp;
    const pitch = 0.7 * closing - 0.25 * opening;
    const bank = forward * (mix(0, 0.55, closing) - 0.3 * opening + 0.25 * launch);
    const zoom = mix(1, size, lift) * mix(1, 0.8, opening) * mix(1, 0.7, launch);
    const away = -70 * windUp + launch * (Math.hypot(view.width, view.height) + 300);
    const position = (travel: number) => ({
      x: mix(start.x, stage.x, lift) + Math.sin(forward * 0.95) * travel,
      y: mix(start.y, stage.y, lift) - Math.cos(0.95) * travel - Math.sin(Math.max(travel, 0) / 180) * 18,
    });
    const at = position(away);

    /** From the folded sheet to the screen. */
    const place = ({ x, y, z }: Point): Point => {
      const y0 = y - height / 2;
      const y1 = y0 * Math.cos(pitch) - z * Math.sin(pitch);
      const z1 = y0 * Math.sin(pitch) + z * Math.cos(pitch);
      const x2 = x * Math.cos(bank) + z1 * Math.sin(bank);
      const z2 = -x * Math.sin(bank) + z1 * Math.cos(bank);
      return {
        x: at.x + zoom * (x2 * Math.cos(heading) - y1 * Math.sin(heading)),
        y: at.y + zoom * (x2 * Math.sin(heading) + y1 * Math.cos(heading)),
        z: z2,
      };
    };

    /** One flat piece of paper. `u` is the distance from the middle fold. */
    const fold = (side: 1 | -1, isFlap: boolean, isWing: boolean) => (flatU: number, flatY: number) => {
      let u = flatU;
      let y = flatY;
      let z = 0;
      if (isFlap) {
        const angle = corner[side === forward ? 0 : 1];
        const along = (u + y) / 2;
        const across = (u - y) / 2;
        z = across * Math.SQRT2 * Math.sin(angle);
        u = along + across * Math.cos(angle);
        y = along - across * Math.cos(angle);
      }
      if (isWing) {
        const du = u - crease;
        u = crease + du * Math.cos(wingAngle) + z * Math.sin(wingAngle);
        z = -du * Math.sin(wingAngle) + z * Math.cos(wingAngle);
      }
      const x = u * Math.cos(halfAngle) - z * Math.sin(halfAngle);
      z = u * Math.sin(halfAngle) + z * Math.cos(halfAngle);
      return place({ x: side * x, y, z });
    };

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, view.width, view.height);

    if (launch > 0) {
      ctx.fillStyle = BACK;
      for (let dot = -70; dot < away - 90 * zoom; dot += 22) {
        const { x, y } = position(dot);
        ctx.globalAlpha = Math.max(0, 1 - (away - dot) / 700);
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    const k = crease;
    const h = half;
    const sheets = ([1, -1] as const).flatMap((side) =>
      [false, true].map((isWing) => {
        const body: Flat[] = isWing ? [[k, k], [h, h], [h, height], [k, height]] : [[0, 0], [k, k], [k, height], [0, height]];
        const flap: Flat[] = isWing ? [[k, k], [h, k], [h, h]] : [[0, 0], [h, 0], [h, k], [k, k]];
        const pieces = [false, true].map((isFlap) => {
          const map = fold(side, isFlap, isWing);
          const o = map(0, 0);
          const a = map(1, 0);
          const b = map(0, 1);
          const corners = (isFlap ? flap : body).map(([u, y]) => map(u, y));
          const turn = side * ((a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x));
          return { side, o, a, b, corners, front: turn > 0, tilt: Math.min(1, Math.abs(turn) / zoom ** 2) };
        });
        const depth = pieces[0].corners.reduce((sum, { z }) => sum + z, 0) / pieces[0].corners.length;
        // The corners lie on the front of the sheet.
        return { depth, pieces: pieces[0].front ? pieces : pieces.reverse() };
      }),
    );
    sheets.sort((one, two) => one.depth - two.depth);

    for (const { side, o, a, b, corners, front, tilt } of sheets.flatMap(({ pieces }) => pieces)) {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.beginPath();
      corners.forEach(({ x, y }) => ctx.lineTo(x, y));
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = front ? PAPER : BACK;
      ctx.lineWidth = 0.75;
      ctx.lineJoin = 'round';
      ctx.fill();
      ctx.stroke();
      if (front) {
        ctx.save();
        ctx.clip();
        // The piece is flat, so one matrix puts the writing on it.
        const across = { x: side * (a.x - o.x), y: side * (a.y - o.y) };
        ctx.transform(across.x, across.y, b.x - o.x, b.y - o.y, o.x, o.y);
        ctx.drawImage(photo, -half, 0, box.width, height);
        ctx.restore();
      }
      // Paper that turns away from the light gets darker.
      ctx.fillStyle = `rgb(29 29 29 / ${0.5 * (1 - tilt) + (side === forward ? 0 : 0.1 * closing)})`;
      ctx.fill();
    }
  };

  draw(0);
  return new Promise((resolve) => {
    let began = 0;
    const frame = (time: number) => {
      began ||= time;
      const now = time - began;
      if (now >= STEPS.launch[0] + 250) resolve();
      if (now >= STEPS.launch[1]) return canvas.remove();
      draw(now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}

const COLORS = ['#ffcc00', '#4b116f', '#ffffff', '#7b7b7d', '#ffcc00'];
const PIECES = 170;
const FALL_MS = 4500;

type Piece = { x: number; y: number; size: number; speed: number; sway: number; turn: number; spin: number; color: string; shape: number };

/** Rains paper over the whole window, once. Returns a function that stops it. */
export function rainConfetti(canvas: HTMLCanvasElement, onEnd: () => void) {
  const ctx = canvas.getContext('2d')!;
  const [width, height] = [window.innerWidth, window.innerHeight];
  const scale = Math.min(devicePixelRatio, 2);
  Object.assign(canvas, { width: width * scale, height: height * scale });
  ctx.scale(scale, scale);
  const pieces: Piece[] = Array.from({ length: PIECES }, (_, i) => ({
    x: Math.random() * width,
    y: -20 - Math.random() * height * 1.1,
    size: 7 + Math.random() * 9,
    speed: height * (0.42 + Math.random() * 0.3),
    sway: 20 + Math.random() * 40,
    turn: Math.random() * 6,
    spin: (Math.random() - 0.5) * 8,
    color: COLORS[i % COLORS.length],
    shape: i % 4,
  }));
  let frame = 0;
  let began = 0;
  const draw = (now: number) => {
    began ||= now;
    const time = (now - began) / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = Math.min(1, Math.max(0, (FALL_MS / 1000 - time) * 2));
    for (const { x, y, size, speed, sway, turn, spin, color, shape } of pieces) {
      ctx.save();
      ctx.translate(x + Math.sin(time * 2 + turn) * sway, y + speed * time);
      ctx.rotate(turn + spin * time);
      // A paper that turns in the air looks thinner from the side.
      ctx.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(time * 4 + turn)));
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      if (shape === 0) ctx.fillRect(-size / 2, -size / 2, size, size * 1.4);
      else if (shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, 7);
        ctx.fill();
      } else if (shape === 2) {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.7, 0.3, 3.6);
        ctx.stroke();
      } else {
        ctx.font = `700 ${size * 1.8}px monospace`;
        ctx.fillText('</>', -size, size / 2);
      }
      ctx.restore();
    }
    if (time * 1000 < FALL_MS) frame = requestAnimationFrame(draw);
    else onEnd();
  };
  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}

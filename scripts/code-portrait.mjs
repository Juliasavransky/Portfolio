// Draws the profile photo in characters of code, for the lens on the About page.
// Run it again after replacing the photo: node scripts/code-portrait.mjs
import sharp from 'sharp';

const PHOTO = 'public/images/myProfile.jpg';
const OUT = 'public/images/myProfileCode.webp';
const COLUMNS = 124;
const CELL = { w: 9, h: 13 };
const CODE =
  'const julia = { design: true, code: true, magic: true }; <h1>Web Witch</h1> .spell { color: #ffcc00; display: grid; } ' +
  'function build(dream) { return <Site idea={dream} />; } export default julia; ';

const { width, height } = await sharp(PHOTO).metadata();
const rows = Math.round((COLUMNS * CELL.w * height) / width / CELL.h);
const light = await sharp(PHOTO)
  .greyscale()
  .clahe({ width: 40, height: 28, maxSlope: 3 })
  .resize(COLUMNS, rows, { fit: 'fill' })
  .normalise({ lower: 2, upper: 98 })
  .sharpen({ sigma: 1 })
  .raw()
  .toBuffer();

const code = CODE.replaceAll(' ', '·');
const escape = (sign) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[sign] ?? sign;
const mix = (from, to, t) => from.map((value, i) => Math.round(value + (to[i] - value) * t));
const PURPLE = [70, 16, 104];
const YELLOW = [255, 204, 0];
const WHITE = [255, 255, 255];

let signs = '';
for (let i = 0; i < COLUMNS * rows; i++) {
  // The wall behind stays dimmer than the face.
  const wall = Math.hypot((i % COLUMNS) / COLUMNS - 0.47, (Math.floor(i / COLUMNS) / rows - 0.62) * 0.75);
  const t = (light[i] / 255) ** 1.5 * (wall < 0.33 ? 1 : Math.max(0.35, 1 - (wall - 0.33) * 4));
  const x = (i % COLUMNS) * CELL.w;
  const y = Math.floor(i / COLUMNS) * CELL.h;
  const ink = t < 0.65 ? mix(PURPLE, YELLOW, t / 0.65) : mix(YELLOW, WHITE, (t - 0.65) / 0.35);
  // A faint block under each character keeps the face readable from a distance.
  signs += `<rect x="${x}" y="${y}" width="${CELL.w}" height="${CELL.h}" fill="rgb(${ink})" opacity="0.5"/>`;
  signs += `<text x="${x + CELL.w / 2}" y="${y + CELL.h * 0.78}" fill="rgb(${ink})">${escape(code[i % code.length])}</text>`;
}
const w = COLUMNS * CELL.w;
const h = rows * CELL.h;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#1d0530"/><g font-family="DejaVu Sans Mono, monospace" font-weight="700" font-size="14.5" text-anchor="middle">${signs}</g></svg>`;
await sharp(Buffer.from(svg)).resize(w, Math.round((w * height) / width), { fit: 'fill' }).webp({ quality: 60 }).toFile(OUT);

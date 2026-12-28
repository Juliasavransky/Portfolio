/**
 * Original stickers for the drawing page. One SVG source serves the page and the saved picture.
 * Each drawing sits in a 100 x 100 box and gets a white die-cut edge.
 */
const Y = '#ffcc00';
const P = '#4b116f';
const K = '#1d1d1d';
const G = '#7b7b7d';
const W = '#fff';

const ART = {
  hut: `<path d='M40 66l-7 11 5 12M61 66l7 11-5 12' fill='none' stroke='${Y}' stroke-width='5'/><path d='M38 89l-9 3M38 89l1 6M38 89l7 2M63 89l-7 2M63 89l-1 6M63 89l9 3' fill='none' stroke='${Y}' stroke-width='4'/><path d='M28 40h45l-3 29H31z' fill='${P}'/><path d='M29 51h43M30 60h41' stroke='${K}' stroke-width='1.5'/><path d='M43 69V55q7-8 14 0v14z' fill='${Y}'/><path d='M62 14h9v18h-9z' fill='${G}'/><path d='M50 11L17 43l7 5 26-24 27 24 7-5z' fill='${Y}'/><path d='M50 24L29 43.5V44h43z' fill='${P}'/><circle cx='50' cy='37' r='4.5' fill='${Y}'/>`,
  cat: `<path d='M70 82q19 3 17-17-1-10 4-13' fill='none' stroke='${K}' stroke-width='7'/><path d='M30 90q-5-28 8-38h23q15 12 12 38z' fill='${K}'/><path d='M25 18l13 9q12-4 23 0l13-9q5 20 1 31-7 14-25 14T25 49q-5-11 0-31z' fill='${K}'/><ellipse cx='39' cy='42' rx='7' ry='6' fill='${Y}'/><ellipse cx='60' cy='42' rx='7' ry='6' fill='${Y}'/><path d='M39 37v10M60 37v10' stroke='${K}' stroke-width='3'/><path d='M47 51h5l-2.5 3z' fill='${W}'/><path d='M44 80v10M56 80v10' stroke='${G}' stroke-width='1.5'/>`,
  potion: `<path d='M42 23v17L22 74q-6 15 10 16h36q16-1 10-16L58 40V23z' fill='${W}'/><path d='M31 59q10-6 20 0t18 0l9 16q5 14-10 15H32q-15-1-10-15z' fill='${P}'/><path d='M42 23v17L22 74q-6 15 10 16h36q16-1 10-16L58 40V23' fill='none' stroke='${K}' stroke-width='4'/><path d='M40 10h20v13H40z' fill='${Y}'/><circle cx='41' cy='74' r='5' fill='${Y}'/><circle cx='58' cy='80' r='3.5' fill='${Y}'/><circle cx='56' cy='68' r='2.5' fill='${W}'/>`,
  moon: `<path d='M62 9A42 42 0 1 0 90 66 36 36 0 0 1 62 9z' fill='${Y}'/><path d='M30 47q5 5 10 0' fill='none' stroke='${K}' stroke-width='3.5'/><path d='M37 64q10 8 18 1' fill='none' stroke='${K}' stroke-width='3.5'/><path d='M78 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z' fill='${W}' stroke='${K}' stroke-width='2'/>`,
  star: `<path d='M50 7l12 27 30 4-22 20 6 30-26-15-26 15 6-30L8 38l30-4z' fill='${Y}'/><circle cx='41' cy='47' r='3.5' fill='${K}'/><circle cx='59' cy='47' r='3.5' fill='${K}'/><path d='M43 57q7 7 14 0' fill='none' stroke='${K}' stroke-width='3.5'/>`,
  mushroom: `<path d='M39 50q3 22-6 37 17 7 34 0-9-15-6-37z' fill='${W}' stroke='${K}' stroke-width='3'/><path d='M10 53Q14 13 50 11t40 42q-40 13-80 0z' fill='${P}'/><circle cx='36' cy='31' r='7' fill='${Y}'/><circle cx='61' cy='27' r='5' fill='${Y}'/><circle cx='72' cy='44' r='6' fill='${Y}'/><circle cx='48' cy='46' r='4' fill='${Y}'/><circle cx='22' cy='46' r='4' fill='${Y}'/>`,
  hat: `<path d='M29 70Q37 35 48 18q9-12 27-6-13 5-9 18 5 22 8 40z' fill='${P}'/><path d='M27 72q3-9 5-15 20 9 40 0l3 15z' fill='${Y}'/><path d='M45 62h13v10H45z' fill='none' stroke='${K}' stroke-width='3.5'/><path d='M5 78q45-19 90 0-45 19-90 0z' fill='${P}'/>`,
  tag: `<path d='M10 20h80v50H49L32 86V70H10z' fill='${Y}'/><path d='M36 33L24 45l12 12M64 33l12 12-12 12M55 30L45 60' fill='none' stroke='${K}' stroke-width='6'/>`,
  site: `<path d='M9 17h82v66H9z' fill='${W}' stroke='${K}' stroke-width='4'/><path d='M9 17h82v15H9z' fill='${P}' stroke='${K}' stroke-width='4'/><circle cx='19' cy='24.5' r='2.8' fill='${Y}'/><circle cx='28' cy='24.5' r='2.8' fill='${W}'/><path d='M50 74Q25 57 31 46q9-11 19 2 10-13 19-2 6 11-19 28z' fill='${Y}'/>`,
  hand: `<path d='M24 8l52 46-23 3 14 27-13 7-14-28-16 16z' fill='${W}' stroke='${K}' stroke-width='5'/><path d='M80 10l-6 13M91 25l-14 5M12 60l-6 9' stroke='${Y}' stroke-width='6'/>`,
} as const;

export type StickerKind = keyof typeof ART;
export const STICKERS = Object.keys(ART) as StickerKind[];

/** The edge is the drawing itself with thick lines: white, over a thin grey line that shows on white paper. No filters, so every browser can save it. */
const EDGE = [
  ['a', G, 1.6],
  ['b', W, 0],
].map(([name, paint, more]) => `.${name} *{stroke:${paint};stroke-width:${14 + +more}px;fill:${paint}}.${name} [fill=none]{fill:none;stroke-width:${18 + +more}px}`);

const svg = (kind: StickerKind) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='-9 -9 118 118' stroke-linecap='round' stroke-linejoin='round'>` +
  `<style>${EDGE.join('')}</style><g class='a'>${ART[kind]}</g><g class='b'>${ART[kind]}</g>${ART[kind]}</svg>`;

const urls: Partial<Record<StickerKind, string>> = {};
export const stickerUrl = (kind: StickerKind) => (urls[kind] ??= `data:image/svg+xml,${encodeURIComponent(svg(kind))}`);

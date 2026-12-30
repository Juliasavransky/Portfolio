import { roughBox, scribble } from '@/lib/rough';

/**
 * The site that the process page draws and builds. "current" is Julia's choice: the site that is live today.
 * "next" is this new site, shown beside it in previews only, until Julia picks one.
 * Every drawing traces its own screenshot, so after replacing a picture check its lines.
 */
export type ProcessSite = {
  /** 1440 by 684, drawn over 760 by 361. */
  wide: { src: string; paths: string[] };
  /** 780 by 1240, drawn over 390 by 620. */
  phone: { src: string; paths: string[] };
  /** 1025 by 1188, drawn over 820 by 950. `colors` is the same picture before its images arrive. */
  tablet: { src: string; colors: string; boxes: string[]; texts: string[]; pencil: string[] };
};

const dir = '/images/process';

const current: ProcessSite = {
  wide: {
    src: `${dir}/oldWide.webp`,
    paths: [
      roughBox(6, 6, 748, 349, 2),
      roughBox(16, 18, 40, 18, 3),
      roughBox(4, 82, 94, 36, 5),
      'M8 154h88M8 191h88M8 229h88',
      'M18 256a11 11 0 1 1-1 0zM47 256a11 11 0 1 1-1 0zM78 256a11 11 0 1 1-1 0z',
      'M345 38l18 74 22-60 22 60 20-74',
      roughBox(446, 40, 110, 70, 8),
      'M318 146l18 74 22-60 22 60 20-74',
      roughBox(422, 146, 174, 76, 12),
      scribble(145, 260, 600, 15),
      scribble(170, 282, 550, 21),
      roughBox(345, 302, 190, 40, 20),
    ],
  },
  phone: {
    src: `${dir}/oldPhone.webp`,
    paths: [
      roughBox(6, 6, 378, 608, 2),
      roughBox(18, 20, 50, 24, 3),
      'M347 24h26M347 33h26M347 42h26',
      'M82 82l22 78 25-62 25 62 24-78',
      roughBox(196, 80, 108, 78, 8),
      'M60 196l22 76 25-60 25 60 24-76',
      roughBox(176, 194, 176, 78, 12),
      scribble(50, 324, 290, 8),
      scribble(30, 360, 330, 12),
      scribble(60, 396, 270, 15),
      scribble(45, 432, 300, 18),
      scribble(60, 468, 270, 21),
      scribble(60, 504, 270, 24),
      roughBox(44, 566, 302, 46, 20),
    ],
  },
  tablet: {
    src: `${dir}/oldTablet.webp`,
    colors: `${dir}/oldColors.webp`,
    boxes: [
      roughBox(20, 22, 72, 40, 9),
      'M765 29h33M765 41h33M765 52h33',
      'M272 164l28 104 34-84 34 84 30-104',
      roughBox(416, 162, 144, 106, 14, 7),
      'M240 324l28 104 34-84 34 84 30-104',
      roughBox(388, 322, 226, 108, 5, 7),
      roughBox(92, 747, 636, 98, 20, 7),
    ],
    texts: [scribble(100, 508, 620, 8), scribble(80, 553, 660, 12), scribble(110, 598, 600, 15), scribble(120, 643, 580, 21)],
    pencil: [roughBox(222, 144, 412, 300, 14, 7), 'M626 480l-20-46 46 20 78 78-26 26zM652 454l-26 26'],
  },
};

const next: ProcessSite = {
  wide: {
    src: `${dir}/newWide.webp`,
    paths: [
      roughBox(6, 6, 748, 349, 2),
      'M684 12l-12 10 12 10M708 12l12 10-12 10M696 8v28',
      scribble(240, 23, 160, 5),
      roughBox(164, 12, 60, 23, 7),
      roughBox(102, 50, 556, 162, 3),
      'M102 76q280 6 556 0',
      roughBox(506, 108, 128, 38, 8),
      roughBox(534, 160, 100, 38, 11),
      scribble(120, 131, 210, 12),
      scribble(120, 146, 210, 15),
      roughBox(256, 174, 77, 25, 20),
      roughBox(162, 174, 87, 25, 23),
      roughBox(181, 236, 398, 118, 26),
      'M184 278h390M280 240v36M380 240v36M480 240v36M184 332h390',
    ],
  },
  phone: {
    src: `${dir}/newPhone.webp`,
    paths: [
      roughBox(6, 6, 378, 608, 2),
      'M340 26l-14 15 14 15M360 26l14 15-14 15M350 18v48',
      roughBox(16, 18, 79, 44, 7),
      roughBox(17, 89, 356, 216, 3),
      'M17 138q180 6 356 0',
      scribble(130, 165, 220, 9),
      roughBox(218, 186, 136, 42, 8),
      roughBox(260, 240, 94, 44, 11),
      roughBox(17, 353, 356, 262, 26),
      'M20 432h350M108 358v70M195 358v70M284 358v70M20 466h350M20 500h350M20 530h350M108 535v74M282 535v74',
    ],
  },
  tablet: {
    src: `${dir}/newTablet.webp`,
    colors: `${dir}/newColors.webp`,
    boxes: [
      'M752 16l-14 17 14 17M774 16l14 17-14 17M763 10v52',
      roughBox(370, 62, 113, 46, 9),
      roughBox(32, 132, 756, 358, 2, 7),
      'M34 182q370 8 752 0',
      roughBox(462, 252, 296, 88, 14, 7),
      roughBox(544, 368, 214, 88, 5, 7),
      roughBox(32, 536, 756, 284, 20, 7),
      'M36 604h748M225 542v58M410 542v58M595 542v58M36 748h748M224 752v62M595 752v62',
      roughBox(32, 848, 756, 110, 31, 7),
    ],
    texts: [scribble(520, 82, 260, 8), scribble(500, 216, 256, 12)],
    pencil: [roughBox(436, 232, 336, 240, 14, 7), 'M438 508l-20-46 46 20 78 78-26 26zM464 482l-26 26'],
  },
};

export const processSites = { current, next };

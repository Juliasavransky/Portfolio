/** The letter keys of an Israeli keyboard: Latin and Hebrew on the same key. */
export const ROWS: [latin: string, hebrew: string][][] = [
  [['q', '/'], ['w', "'"], ['e', 'ק'], ['r', 'ר'], ['t', 'א'], ['y', 'ט'], ['u', 'ו'], ['i', 'ן'], ['o', 'ם'], ['p', 'פ']],
  [['a', 'ש'], ['s', 'ד'], ['d', 'ג'], ['f', 'כ'], ['g', 'ע'], ['h', 'י'], ['j', 'ח'], ['k', 'ל'], ['l', 'ך'], [';', 'ף']],
  [['z', 'ז'], ['x', 'ס'], ['c', 'ב'], ['v', 'ה'], ['b', 'נ'], ['n', 'מ'], ['m', 'צ'], [',', 'ת'], ['.', 'ץ'], ['/', '.']],
];
export const SPACE = ' ';

/** Which key types a letter. Everything that is not on the keyboard is typed with the space bar. */
export const keyOf = (letter: string): string => {
  const small = letter.toLowerCase();
  const keys = ROWS.flat();
  return (keys.find(([, hebrew]) => hebrew === small) ?? keys.find(([latin]) => latin === small))?.[0] ?? SPACE;
};

export type Side = 'left' | 'right';
export type Hand = { src: string; width: number; height: number; tips: [x: number, y: number][] };

/** The fingertips in each picture, as parts of its width and height: little finger, ring, middle, index, thumb. */
export const HANDS: Record<Side, Hand> = {
  left: { src: '/images/hand-left.webp', width: 856, height: 1396, tips: [[0.257, 0.168], [0.449, 0.074], [0.568, 0.032], [0.743, 0.07], [0.928, 0.292]] },
  right: { src: '/images/hand-right.webp', width: 856, height: 1396, tips: [[0.743, 0.168], [0.554, 0.074], [0.432, 0.034], [0.255, 0.074], [0.072, 0.289]] },
};

/** The hand and the finger of a key, as in touch typing. */
const FINGERS = [0, 1, 2, 3, 3, 3, 3, 2, 1, 0];
export const fingerOf = (key: string): { side: Side; finger: number } => {
  const column = Math.max(...ROWS.map((row) => row.findIndex(([latin]) => latin === key)));
  if (column < 0) return { side: 'right', finger: 4 };
  return { side: column < 5 ? 'left' : 'right', finger: FINGERS[column] };
};

import type { Sign } from '@/lib/signs';

/** The three secret signs, and three that open nothing. */
const PATHS = {
  bolt: 'M14.5 2 7 13.2l9.6-1.8L9.5 22',
  star: 'M12 2.2 17.8 20 2.7 9h18.6L6.2 20z',
  spiral: 'M12 11a2 2 0 0 1 4 0 4 4 0 0 1-8 0 6 6 0 0 1 12 0 8 8 0 0 1-16 0',
  moon: 'M15.5 3.5a9 9 0 1 0 5 12.5 8 8 0 0 1-5-12.5z',
  heart: 'M12 20.5C-2 11 6 1.5 12 7.5c6-6 14 3.5 0 13z',
  wave: 'M2 12c2.5-7 5-7 7.5 0s5 7 7.5 0c1.2-3.5 3-5.2 5-5',
} satisfies Record<Sign, string> & Record<string, string>;

export type SignName = keyof typeof PATHS;

export default function SignPicture({ sign }: { sign: SignName }) {
  return (
    <svg
      viewBox='0 0 24 24'
      aria-hidden='true'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d={PATHS[sign]} />
    </svg>
  );
}

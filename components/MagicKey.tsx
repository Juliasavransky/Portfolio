import type { ReactNode } from 'react';
import styles from './TypingHero.module.css';
import { useT } from '@/lib/i18n';

export type Magic = 'escape' | 'confetti' | 'lens' | 'mail' | 'control' | 'space' | 'paint';

/** A picture key of the drawn keyboard. It wakes up when the typing ends. The real keys of the visitor do nothing here. */
export default function MagicKey({ name, pressed, onPress }: { name: Magic; pressed?: boolean; onPress: (key: Magic) => void }) {
  const { home } = useT();
  return (
    <button type='button' data-name={name} className={styles.magic} aria-pressed={pressed} onClick={() => onPress(name)}>
      <svg viewBox='0 0 48 48' aria-hidden='true'>
        {PICTURES[name]}
      </svg>
      <span>{home.keys[name]}</span>
    </button>
  );
}

const [Y, P, W] = ['#ffcc00', '#4b116f', '#fff'];
const PICTURES: Record<Magic, ReactNode> = {
  escape: (
    <>
      <circle cx='29' cy='9' r='5' fill={Y} stroke={P} strokeWidth='3' />
      <path d='M27 17 21 29l8 6-3 9M21 29l-5 7H7M25 20l-9-1-5 6M26 20l6 6 7-3' stroke={P} strokeWidth='4' />
      <path d='M3 14h9M2 21h5' stroke={Y} strokeWidth='3.500' />
    </>
  ),
  confetti: (
    <>
      <path d='M6 43 17 17l15 15z' fill={Y} stroke={P} strokeWidth='3' />
      <path d='M11 31.500 18 38M14 24l11 11' stroke={P} strokeWidth='3' />
      <path d='M24 17c-1-5 3-6 1-11M32 25c5 1 6-3 11-1' stroke={P} strokeWidth='3' />
      <path d='m31 16 6-6' stroke={Y} strokeWidth='4' />
      <circle cx='35' cy='34' r='2.500' fill={P} />
      <circle cx='14' cy='9' r='2.500' fill={Y} />
      <circle cx='42' cy='15' r='2' fill={P} />
    </>
  ),
  lens: (
    <>
      <path d='m30 30 13 13' stroke={P} strokeWidth='7' />
      <circle cx='20' cy='20' r='14' fill={Y} stroke={P} strokeWidth='4' />
      <path d='M12 19a8 8 0 0 1 7-7' stroke={W} strokeWidth='3' />
    </>
  ),
  mail: (
    <>
      <path d='M4 11h40v27H4z' fill={Y} stroke={P} strokeWidth='3.500' />
      <path d='m5 13 19 14 19-14' stroke={P} strokeWidth='3.500' />
    </>
  ),
  control: <path d='M12 14h18a11 11 0 0 1 0 22H14M20 5l-9 9 9 9' stroke={P} strokeWidth='5' />,
  paint: (
    <>
      <path d='M5 40c8-7 12 5 20-1s10-1 17-2' stroke={P} strokeWidth='4' />
      <path d='m13 31 3-10L33 4l8 8-17 17z' fill={Y} stroke={P} strokeWidth='3.500' />
      <path d='m28 9 8 8' stroke={P} strokeWidth='3' />
    </>
  ),
  space: (
    <>
      <path d='M24 3c8 6 10 17 7 30H17C14 20 16 9 24 3z' fill={W} stroke={P} strokeWidth='3.500' />
      <circle cx='24' cy='17' r='4' fill={Y} stroke={P} strokeWidth='3' />
      <path d='m16 24-7 8v6l8-5M32 24l7 8v6l-8-5' fill={P} stroke={P} strokeWidth='2' />
      <path d='M20 37c0 5 4 4 4 9 0-5 4-4 4-9' fill={Y} stroke={Y} strokeWidth='2' />
    </>
  ),
};

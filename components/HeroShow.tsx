import type { CSSProperties } from 'react';
import styles from './HeroShow.module.css';

export type Show = 'escape' | 'mail' | 'space';

const LETTERS = 9;

/** The short plays of the Esc, @ and space keys. Decoration only: what they offer is written beside the keyboard. */
export default function HeroShow({ show, onEnd }: { show: Show; onEnd: () => void }) {
  if (show === 'escape') {
    return (
      <div className={styles.runner} aria-hidden='true' onAnimationEnd={(event) => event.target === event.currentTarget && onEnd()}>
        <svg viewBox='0 0 120 150'>
          <g className={styles.body} strokeLinecap='round' strokeLinejoin='round' fill='none' stroke='#fff' strokeWidth='9'>
            <path className={styles.legBack} d='M56 98 48 120l-16 12' />
            <path className={styles.legFront} d='M58 98l12 20-4 22' />
            <path d='m44 58 30-2 8 44-52 2z' fill='#4b116f' strokeWidth='4' />
            <path className={styles.armBack} d='M50 64 32 78l-12-8' />
            <path className={styles.armFront} d='m68 64 18 12 14-10' />
            <circle cx='62' cy='40' r='15' fill='#fff' stroke='#1d1d1d' strokeWidth='3' />
            <path d='M68 38v3M74 38v3M67 48q4-3 8 0' stroke='#1d1d1d' strokeWidth='3' />
            <path d='M48 36c-12 0-18 8-26 4' stroke='#7b7b7d' strokeWidth='8' />
            <path d='M36 32 86 24 60 22 46 2 48 28z' fill='#ffcc00' stroke='#1d1d1d' strokeWidth='3' />
          </g>
        </svg>
      </div>
    );
  }
  if (show === 'mail') {
    return (
      <div className={styles.mail} aria-hidden='true'>
        {Array.from({ length: LETTERS }, (_, i) => (
          <svg
            key={i}
            viewBox='0 0 48 36'
            // From side to side, and not in order, like a flock.
            style={{ '--side': ((i * 4) % LETTERS) - (LETTERS - 1) / 2, '--i': i } as CSSProperties}
            onAnimationEnd={i === LETTERS - 1 ? onEnd : undefined}
          >
            <path d='M2 2h44v32H2z' fill={i % 3 ? '#fff' : '#ffcc00'} stroke='#1d1d1d' strokeWidth='2.500' />
            <path d='m3 4 21 16L45 4' fill='none' stroke='#4b116f' strokeWidth='3' />
          </svg>
        ))}
      </div>
    );
  }
  return (
    <div className={styles.rocket} aria-hidden='true' onAnimationEnd={(event) => event.target === event.currentTarget && onEnd()}>
      <svg viewBox='0 0 100 190'>
        <path className={styles.flame} d='M34 128c-6 30 12 34 16 58 4-24 22-28 16-58z' fill='#ffcc00' />
        <path d='M30 84 8 112v26l26-18zM70 84l22 28v26l-26-18z' fill='#4b116f' stroke='#fff' strokeWidth='4' />
        <path d='M50 4c26 24 32 70 20 124H30C18 74 24 28 50 4z' fill='#fff' stroke='#1d1d1d' strokeWidth='3' />
        <circle cx='50' cy='58' r='14' fill='#ffcc00' stroke='#4b116f' strokeWidth='6' />
        <path d='M30 108h40' stroke='#4b116f' strokeWidth='6' />
      </svg>
    </div>
  );
}

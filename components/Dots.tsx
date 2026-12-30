import styles from './Dots.module.css';

const COLORS = { bg: 'var(--bg)', yellow: 'var(--yellow)', purple: 'var(--purple)', white: '#fff' };

type Props = {
  /** The color that the dots are printed in. */
  color: keyof typeof COLORS;
  /** The dots of the next section rise over the end of this one. Otherwise the color of this one falls into the next. */
  up?: boolean;
  className?: string;
};

/**
 * One color turns into another in printed dots, as at the end of the desk on the home page (Work.module.css).
 * It stands between two sections and takes no room: it lies over the empty edge of one of them,
 * which should be at least `--dots` high so that no text is under it.
 */
export default function Dots({ color, up = false, className = '' }: Props) {
  return (
    <div
      className={`${styles.dots} ${className}`}
      data-dots={up ? 'up' : 'down'}
      style={{ '--dots-color': COLORS[color] } as React.CSSProperties}
      aria-hidden='true'
    />
  );
}

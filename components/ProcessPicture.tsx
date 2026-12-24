import styles from './ProcessPicture.module.css';

const LAST = 6;
/** Shows its children from one stage of the work until another. */
const shown = (stage: number, from: number, to = LAST) => ({ className: styles.part, 'data-shown': stage >= from && stage <= to });

const Heart = ({ x, y }: { x: number; y: number }) => (
  <path transform={`translate(${x} ${y})`} d='M0 14C-22 0-14-16 0-6 14-16 22 0 0 14z' fill='var(--bg)' />
);

/** One browser window that turns from a conversation into a live site, a step at a time. Decoration only. */
export default function ProcessPicture({ stage }: { stage: number }) {
  const drawn = stage >= 3;
  const box = {
    className: styles.box,
    'data-drawn': drawn,
    stroke: drawn ? 'none' : 'var(--white)',
    strokeWidth: 2,
    strokeDasharray: '7 6',
  };
  return (
    <svg viewBox='0 0 400 300' className={styles.picture} aria-hidden='true' direction='ltr'>
      <rect x='3' y='3' width='394' height='294' rx='6' fill='var(--bg)' stroke='var(--yellow)' strokeWidth='4' />
      <path d='M3 38h394' stroke='var(--yellow)' strokeWidth='4' />
      <g fill='var(--yellow)'>
        <circle cx='22' cy='21' r='5' />
        <circle cx='38' cy='21' r='5' />
        <circle cx='54' cy='21' r='5' />
      </g>
      <rect x='76' y='12' width='300' height='17' rx='8' fill='none' stroke='var(--grey)' strokeWidth='2' />
      <rect {...shown(stage, 5)} x='76' y='12' width='300' height='17' rx='8' fill='var(--yellow)' />

      {/* A first conversation */}
      <g {...shown(stage, 0, 0)}>
        <path d='M210 70h150v66h-24l-16 20v-20H210z' fill='var(--yellow)' />
        <path d='M228 92h112M228 112h70' stroke='var(--bg)' strokeWidth='7' />
        <path d='M40 160h170v72H92l-18 22v-22H40z' fill='var(--purple)' stroke='var(--white)' strokeWidth='2' />
        <g fill='var(--white)'>
          <circle cx='98' cy='196' r='7' />
          <circle cx='125' cy='196' r='7' />
          <circle cx='152' cy='196' r='7' />
        </g>
      </g>

      {/* The plan: which pages there are */}
      <g {...shown(stage, 1, 1)} fill='none' stroke='var(--white)' strokeWidth='3'>
        <path d='M200 112v40M80 190v-38h240v38M200 152v38' />
        <rect x='150' y='66' width='100' height='46' fill='var(--yellow)' stroke='none' />
        <rect x='35' y='190' width='90' height='62' />
        <rect x='155' y='190' width='90' height='62' />
        <rect x='275' y='190' width='90' height='62' />
        <path d='M64 220l12 12 22-24M184 220l12 12 22-24' stroke='var(--yellow)' strokeWidth='6' />
      </g>

      {/* The layout: dashed while it is a design, solid once it is built */}
      <g {...shown(stage, 2)}>
        <rect {...box} x='24' y='56' width='352' height='22' fill='var(--purple)' />
        <rect {...box} x='206' y='94' width='170' height='108' fill='var(--yellow)' />
        <rect {...box} x='24' y='218' width='106' height='60' fill='var(--purple)' />
        <rect {...box} x='147' y='218' width='106' height='60' fill='var(--purple)' />
        <rect {...box} x='270' y='218' width='106' height='60' fill='var(--purple)' />
      </g>
      <g {...shown(stage, 2, 2)}>
        <circle cx='52' cy='124' r='18' fill='var(--yellow)' />
        <circle cx='96' cy='124' r='18' fill='var(--purple)' stroke='var(--white)' strokeWidth='2' />
        <circle cx='140' cy='124' r='18' fill='var(--white)' />
        <path d='M250 128l8 58 14-18 22-2z' fill='var(--white)' stroke='var(--bg)' strokeWidth='3' />
      </g>
      <g {...shown(stage, 3, 3)} fill='none' strokeWidth='7'>
        <path d='M24 104h54M44 124h96M44 144h66M64 164h84M24 184h40' stroke='var(--yellow)' />
        <path d='M86 104h44M118 144h40M72 184h26' stroke='var(--white)' />
      </g>
      <g {...shown(stage, 4)} fill='none' stroke='var(--white)'>
        <path d='M24 112h160M24 134h118' strokeWidth='13' />
        <path d='M24 158h150' strokeWidth='5' />
        <rect x='24' y='176' width='74' height='26' fill='var(--yellow)' stroke='none' />
        <path d='M36 236h82M36 252h54M159 236h82M159 252h54M282 236h82M282 252h54' strokeWidth='5' />
      </g>
      <path {...shown(stage, 4, 4)} d='M258 146l24 26 46-52' fill='none' stroke='var(--bg)' strokeWidth='14' />
      <path
        {...shown(stage, 5, 5)}
        d='M291 104l11 31 33 1-26 20 9 32-27-19-27 19 9-32-26-20 33-1z'
        fill='var(--bg)'
      />
      <g {...shown(stage, 6)}>
        <Heart x={262} y={152} />
        <Heart x={322} y={136} />
        <Heart x={304} y={180} />
      </g>
    </svg>
  );
}

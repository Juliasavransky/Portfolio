import Image from 'next/image';
import { type CSSProperties, type PointerEvent, useRef, useState } from 'react';
import styles from './SketchToSite.module.css';
import { useLang, useT } from '@/lib/i18n';
import { roughBox, scribble } from '@/lib/rough';

/** The same home page twice, drawn by hand over its real screenshot: wide, and as it looks on a phone. */
const WIDE = [
  roughBox(6, 6, 748, 349, 2),
  roughBox(82, 16, 596, 48, 3),
  'M380 14a25 25 0 1 1-1 0z',
  scribble(120, 40, 200, 5),
  scribble(450, 40, 200, 8),
  'M150 330c-80-40-80-180 0-220s190-10 200 80-60 140-100 150z',
  'M219 200a32 32 0 1 1-1 0zM140 350c6-90 150-90 158 0',
  scribble(480, 124, 190, 8),
  scribble(500, 156, 170, 12),
  scribble(465, 188, 205, 15),
  scribble(420, 270, 250, 21),
  roughBox(566, 318, 106, 28, 20),
];
const PHONE = [
  roughBox(6, 6, 378, 608, 2),
  'M195 12a41 41 0 1 1-1 0z',
  'M328 52h24M328 65h24',
  scribble(90, 172, 215, 8),
  scribble(105, 212, 180, 12),
  scribble(70, 252, 250, 15),
  'M80 600c-60-70-50-230 40-280s230-10 245 110-20 140-40 170z',
  'M195 432a42 42 0 1 1-1 0zM98 606c6-112 188-112 194 0',
];

const Drawing = ({ paths, box, className }: { paths: string[]; box: string; className: string }) => (
  <svg viewBox={box} className={className}>
    {paths.map((d, i) => (
      <path key={d} d={d} pathLength={1} style={{ '--turn': i } as CSSProperties} />
    ))}
  </svg>
);

/** The opening of the process page: a sketch on paper, and a broom that sweeps it into the finished site. */
export default function SketchToSite() {
  const rtl = useLang() === 'he';
  const { process: t } = useT();
  /** Where the broom stands, in percent from the left. Until it is moved, the style sheet decides. */
  const [at, setAt] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  /** Where the pointer and the edge of the sketch were when the broom was caught, so it never jumps. */
  const start = useRef({ pointer: 0, edge: 0 });
  const moved = useRef(false);

  const [noSketch, allSketch] = rtl ? [0, 100] : [100, 0];
  const rest = rtl ? 25 : 75;
  const site = Math.round(Math.abs((at ?? rest) - allSketch));

  const grab = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    moved.current = false;
    start.current = {
      pointer: e.clientX,
      edge: parseFloat(getComputedStyle(e.currentTarget.parentElement!).getPropertyValue('--sketch-x')),
    };
  };
  const drag = (e: PointerEvent<HTMLElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { pointer, edge } = start.current;
    const by = e.clientX - pointer;
    // A tap that trembles, or a finger that scrolls the page, is not a drag.
    if (!moved.current && Math.abs(by) < 5) return;
    moved.current = true;
    setDragging(true);
    setAt(Math.min(100, Math.max(0, edge + (by / e.currentTarget.parentElement!.clientWidth) * 100)));
  };

  return (
    <section
      className={styles.opening}
      data-moved={at !== null || undefined}
      data-dragging={dragging || undefined}
      style={at === null ? undefined : ({ '--sketch-x': `${at}%` } as CSSProperties)}
    >
      <div className={styles.done}>
        <div className={styles.words}>
          <h1 className={styles.title}>
            <span className='topic'>{t.topic} </span>
            {t.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className={styles.lead}>{t.lead}</p>
        </div>
        <div className={styles.screen}>
          <Image src='/images/kerenSite.jpg' alt='' width={1440} height={684} sizes='55vw' className={styles.wide} />
          <Image src='/images/kerenPhone.jpg' alt='' width={780} height={1240} sizes='20rem' className={styles.phone} />
        </div>
      </div>
      <div className={styles.sketch} aria-hidden='true'>
        <div className={styles.words}>
          <div className={styles.title}>
            <span className='topic'>{t.topic}</span>
            {t.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <p className={styles.lead}>{t.lead}</p>
        </div>
        <div className={styles.screen}>
          <Drawing paths={WIDE} box='0 0 760 361' className={styles.wide} />
          <Drawing paths={PHONE} box='0 0 390 620' className={styles.phone} />
        </div>
      </div>
      {/* For the keyboard and for screen readers. The pointer drags the broom itself, or taps it. */}
      <input
        type='range'
        dir='ltr'
        min={0}
        max={100}
        step={5}
        value={Math.round((at ?? rest) / 5) * 5}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label={t.sketch.label}
        aria-valuetext={t.sketch.value.replace('{n}', String(site))}
        className={`srOnly ${styles.slider}`}
      />
      <span
        className={styles.broom}
        aria-hidden='true'
        onPointerDown={grab}
        onPointerMove={drag}
        onLostPointerCapture={() => setDragging(false)}
        onClick={() => {
          if (!moved.current) setAt(at === noSketch ? allSketch : noSketch);
        }}
      >
        {at === null && <span className={styles.hint}>{t.sketch.hint}</span>}
      </span>
    </section>
  );
}

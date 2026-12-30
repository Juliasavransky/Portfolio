import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './SketchToSite.module.css';
import type { ProcessSite } from '@/data/processSites';
import { useLang, useT } from '@/lib/i18n';
import { useBroom } from '@/lib/useBroom';

const Drawing = ({ paths, box, className }: { paths: string[]; box: string; className: string }) => (
  <svg viewBox={box} className={className} aria-hidden='true'>
    {paths.map((d, i) => (
      <path key={d} d={d} pathLength={1} style={{ '--turn': i } as CSSProperties} />
    ))}
  </svg>
);

/** The opening of the process page: a sketch on paper, and a broom that sweeps it into the finished site. */
export default function SketchToSite({ site: picture }: { site: ProcessSite }) {
  const rtl = useLang() === 'he';
  const { process: t } = useT();
  const { at, setAt, dragging, handlers } = useBroom();

  const [noSketch, allSketch] = rtl ? [0, 100] : [100, 0];
  const rest = rtl ? 25 : 75;
  const site = Math.round(Math.abs((at ?? rest) - allSketch));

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
          <Image src={picture.wide.src} alt='' width={1440} height={684} sizes='55vw' className={styles.wide} />
          <Image src={picture.phone.src} alt='' width={780} height={1240} sizes='20rem' className={styles.phone} />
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
          <Drawing paths={picture.wide.paths} box='0 0 760 361' className={styles.wide} />
          <Drawing paths={picture.phone.paths} box='0 0 390 620' className={styles.phone} />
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
        {...handlers(() => setAt(at === noSketch ? allSketch : noSketch))}
      >
        {at === null && <span className={styles.hint}>{t.sketch.hint}</span>}
      </span>
    </section>
  );
}

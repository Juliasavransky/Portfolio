import Image from 'next/image';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import styles from './ProcessPicture.module.css';
import type { ProcessSite } from '@/data/processSites';
import { useLang, useT } from '@/lib/i18n';
import { useBroom } from '@/lib/useBroom';

/** The step in which the site goes live: the sketch is swept away for good. */
const LIVE = 5;
const LAST = 6;

/** Everything is drawn over a screenshot of 820 by 950. */
const BOX = '0 0 820 950';

type Layer = { name: string; from: number; to?: number; paths: string[] };
/** The site grows like a body, and every layer keeps the ones before it. */
const LAYERS: Layer[] = [
  { name: 'vessels', from: 2, paths: [
    'M410 128c0 60-250 20-300 130S70 600 100 720s120 90 190 150',
    'M410 128c0 60 250 20 300 130s40 342 10 462-120 90-190 150',
    'M96 420c50 0 70 30 120 40M80 560c60-10 80 20 130 10M724 420c-50 0-70 30-120 40M740 560c-60-10-80 20-130 10',
    'M100 720c40 0 40 70 90 80M720 720c-40 0-40 70-90 80',
  ] },
  { name: 'idea', from: 0, to: 0, paths: [
    'M120 190c-30-80 90-110 90-30 0 50-50 50-50 100M160 300a5 5 0 1 0 1 0',
    'M640 130l18 48 50 2-40 30 14 50-42-28-42 28 14-50-40-30 50-2z',
    'M130 760c60-70 130 20 60 50s-90-60 0-90 170 30 120 110',
    'M560 800c40-60 60 40 100-10s40 40 70-10M700 740l36 34-44 30',
    'M330 170c30-50 60 40 90-10s50 40 80-6',
  ] },
  { name: 'heart', from: 0, to: 2, paths: ['M410 640C250 540 260 420 330 410c50-6 76 40 80 70 8-34 40-76 90-66 70 14 70 130-90 226z', 'M420 610C300 530 296 450 336 436'] },
];

/** Drawn over both sides, once there is a working site. */
const OVER: Layer[] = [
  { name: 'wow', from: LIVE, to: LIVE, paths: [
    'M60 70l14 42 44 2-34 26 12 44-36-26-36 26 12-44-34-26 44-2z',
    'M740 250l18 52 54 2-42 32 16 54-46-32-46 32 16-54-42-32 54-2z',
    'M110 420l12 36 38 2-30 22 10 38-30-22-30 22 10-38-30-22 38-2z',
  ] },
  { name: 'beat', from: LAST, paths: ['M30 716h110l26-60 40 130 36-100 18 30h300l26-60 40 130 36-100 18 30h110'] },
];

function Lines({ layers, stage, className }: { layers: Layer[]; stage: number; className: string }) {
  return (
    <svg viewBox={BOX} className={className} aria-hidden='true'>
      {layers.map(({ name, from, to = LAST, paths }) => (
        <g key={name + from + to + paths.length} className={styles[name]} data-shown={stage >= from && stage <= to}>
          {paths.map((d, i) => (
            <path key={d} d={d} pathLength={1} style={{ '--turn': i } as CSSProperties} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** One site, on one side finished and on the other still growing, a layer for every step. A broom moves the line between them. */
export default function ProcessPicture({ stage: target, title, site }: { stage: number; title: string; site: ProcessSite }) {
  const rtl = useLang() === 'he';
  const { process: t } = useT();
  const { at, setAt, dragging, handlers } = useBroom();
  const figure = useRef<HTMLElement>(null);
  const [waiting, setWaiting] = useState(false);

  // Below the screen it waits one layer behind, and the new layer grows when the picture is reached.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([{ isIntersecting, boundingClientRect }]) => {
        setWaiting(!isIntersecting && boundingClientRect.top > 0);
        if (isIntersecting) observer.disconnect();
      },
      { rootMargin: '0px 0px -45% 0px' },
    );
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, []);

  const stage = waiting ? target - 1 : target;
  const live = stage >= LIVE;
  const [noSketch, allSketch] = rtl ? [0, 100] : [100, 0];
  const now = at ?? 55;

  return (
    <figure ref={figure} className={styles.figure}>
      <div
        className={styles.frame}
        data-live={live || undefined}
        data-dark={stage >= 2 || undefined}
        data-dragging={dragging || undefined}
        style={at === null || live ? undefined : ({ '--sketch-x': `${at}%` } as CSSProperties)}
      >
        <Image src={site.tablet.src} alt='' width={1025} height={1188} sizes='30rem' />
        <div className={styles.growing}>
          <Image src={site.tablet.colors} alt='' width={512} height={593} sizes='30rem' data-shown={stage >= 2} />
          <Image src={site.tablet.src} alt='' width={1025} height={1188} sizes='30rem' data-shown={stage >= 3} />
          <Lines layers={[
              ...LAYERS,
              { name: 'skeleton', from: 1, to: 4, paths: site.tablet.boxes },
              { name: 'skeleton', from: 1, to: 2, paths: site.tablet.texts },
            ]} stage={stage} className={styles.lines} />
        </div>
        <Lines layers={[...OVER, { name: 'alive', from: LAST, paths: site.tablet.pencil }]} stage={stage} className={styles.lines} />
        {/* The site also answers to a click, and fits a phone. */}
        <svg viewBox='0 0 60 60' className={styles.click} aria-hidden='true' data-shown={stage === 4}>
          <path d='M22 22l10 34 7-14 15-5z' />
          <path d='M14 4l3 9M3 15l9 3M27 5l-2 8' />
        </svg>
        <Image src={site.phone.src} alt='' width={780} height={1240} sizes='9rem' className={styles.phone} data-shown={stage >= 4} />
        {!live && (
          <input
            type='range'
            dir='ltr'
            min={0}
            max={100}
            step={5}
            value={Math.round(now / 5) * 5}
            onChange={(e) => setAt(Number(e.target.value))}
            aria-label={`${title}: ${t.sketch.label}`}
            aria-valuetext={t.sketch.value.replace('{n}', String(Math.round(Math.abs(now - allSketch))))}
            className={`srOnly ${styles.slider}`}
          />
        )}
        <span className={styles.broom} aria-hidden='true' {...handlers(() => setAt(at === noSketch ? allSketch : noSketch))} />
      </div>
      <figcaption className={styles.body} aria-hidden='true'>
        {t.body.slice(0, Math.max(1, stage + 1)).map((part, i) => (
          <span key={part}>
            {i > 0 && ' + '}
            <b data-new={i === stage || undefined}>{part}</b>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

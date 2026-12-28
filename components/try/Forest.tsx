import Image from 'next/image';
import { useRef, useState } from 'react';
import Actions from './Actions';
import styles from './Forest.module.css';
import shared from './Try.module.css';
import { isStill, useStory } from './useStory';
import Hut from '@/components/Hut';
import { featured, siteId } from '@/components/Work';
import { useLang, useT } from '@/lib/i18n';

/** The hut already faces us, high on its legs. */
const FACING = 3.5;

/** A row of fir trees along the bottom of a 1600 by 600 picture. [middle, width, height] */
const firs = (trees: number[][]) =>
  trees
    .map(([x, w, h]) => {
      const tiers = 5;
      const side = (dir: number) =>
        Array.from({ length: tiers }, (_, i) => {
          const y = 600 - h + (h * 0.92 * (i + 1)) / tiers;
          const out = (w / 2) * ((i + 1) / tiers) ** 0.85;
          return [`${x + dir * out} ${y}`, `${x + dir * out * 0.55} ${y - h * 0.035}`];
        });
      const [right, left] = [side(1), side(-1)];
      return `M${x} ${600 - h}L${right.flat().join('L')}L${x + w * 0.06} 600H${x - w * 0.06}L${left.flat().toReversed().join('L')}Z`;
    })
    .join('');
const FAR = firs([[60, 190, 400], [210, 150, 310], [340, 180, 370], [500, 150, 270], [1090, 150, 280], [1240, 190, 380], [1390, 150, 300], [1530, 200, 420]]);
const NEAR = firs([[-10, 300, 560], [170, 220, 330], [1440, 230, 350], [1610, 320, 580]]);

/** Heads of the keys. */
const KEYS = [
  'M60 10a44 44 0 1 0 1 0zM60 34a20 20 0 1 1-1 0z',
  'M60 98C6 66 4 34 22 18s34 0 38 14c4-14 22-30 38-14s16 48-38 80zM60 72c20-14 24-28 18-36s-16 0-18 10c-2-10-12-18-18-10s-2 22 18 36z',
  'M60 4l48 48-48 48-48-48zM60 32L40 52l20 20 20-20z',
  'M60 8c30 0 52 18 48 44s-24 46-48 46-46-18-48-46S30 8 60 8zM48 40a12 12 0 1 0 1 0zM76 48a9 9 0 1 0 1 0z',
];

/** Direction 3. The hut waits in the forest. A knock opens its door, and the page goes on inside. */
export default function Forest() {
  const lang = useLang();
  const { home, feelings, work, projects: gallery, common } = useT();
  const { choice, open, setOpen, choose } = useStory();
  const [knocked, setKnocked] = useState(false);
  const [light, setLight] = useState(false);
  const inside = useRef<HTMLElement>(null);

  const enter = () => {
    inside.current!.scrollIntoView({ behavior: 'instant' });
    inside.current!.focus({ preventScroll: true });
    setLight(false);
    setKnocked(false);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.moon} />
        <svg viewBox='0 0 1600 600' preserveAspectRatio='xMidYMax slice' className={styles.far} aria-hidden='true'>
          <path d={FAR} />
        </svg>
        <h1 className={styles.title}>
          <span className='topic'>{home.topic} </span>
          {home.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <button type='button' className={styles.door} aria-disabled={knocked} onClick={() => !knocked && setKnocked(true)}>
          <Hut awake={knocked} from={FACING} onDone={() => (isStill() ? enter() : setLight(true))} className={styles.hut} />
          <span>לדפוק בדלת?</span>
        </button>
        <svg viewBox='0 0 1600 600' preserveAspectRatio='xMidYMax slice' className={styles.near} aria-hidden='true'>
          <path d={NEAR} />
        </svg>
        <div className={styles.ground}>
          <p>{home.lead}</p>
          <Actions />
        </div>
        {light && <div className={styles.light} onAnimationEnd={enter} />}
      </section>

      <section ref={inside} tabIndex={-1} className={styles.inside} aria-labelledby='feelings'>
        <h2 id='feelings' className={shared.title}>
          {feelings.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p id='feelings-ask' className={styles.ask}>
          {feelings.ask}
        </p>
        <div role='group' aria-labelledby='feelings-ask' className={styles.keys}>
          {KEYS.map((head, i) => {
            const value = i < 3 ? i : 'unsure';
            return (
              <button key={head} type='button' aria-pressed={choice === value} onClick={() => choose(value)}>
                <svg viewBox='0 -14 120 264' aria-hidden='true'>
                  <path d={head} fillRule='evenodd' />
                  <path d='M52 94h16v148H52zM68 190h26v16H68zM68 218h34v18H68z' />
                </svg>
                <span>{i < 3 ? feelings.options[i].word : feelings.unsure}</span>
              </button>
            );
          })}
        </div>
        <p role='status' className={styles.reply}>
          {choice === 'unsure' && feelings.unsureReply}
        </p>
      </section>

      <section className={styles.wall} aria-labelledby='work'>
        <h2 id='work' className={shared.title}>
          {work.title}
        </h2>
        <ul className={styles.windows}>
          {featured.map(({ url, img, alt, name }, i) => (
            <li key={url} data-open={open === i || undefined}>
              <h3>
                <button id={siteId(i)} type='button' aria-expanded={open === i} onClick={() => setOpen(i)}>
                  {feelings.options[i].word}
                  <span className='srOnly'>: {name[lang]}</span>
                </button>
              </h3>
              <div className={styles.window}>
                <Image src={img} alt={open === i ? alt[lang] : ''} width={1518} height={721} sizes='(min-width: 900px) 55vw, 92vw' />
                <i className={styles.shutter} />
                <i className={styles.shutter} />
              </div>
              {open === i && (
                <p>
                  {feelings.options[i].line}{' '}
                  <a href={url} target='_blank' rel='noopener noreferrer'>
                    {gallery.visit}
                    <span className='srOnly'>
                      {' '}
                      {name[lang]} {common.newTab}
                    </span>
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

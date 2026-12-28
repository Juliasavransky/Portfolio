import Image from 'next/image';
import { type CSSProperties, type PointerEvent, useState } from 'react';
import Actions from './Actions';
import styles from './Doodle.module.css';
import { roughBox, roughLine, scribble } from './rough';
import shared from './Try.module.css';
import { useStory } from './useStory';
import { featured, siteId } from '@/components/Work';
import { useLang, useT } from '@/lib/i18n';

/** Where the broom rests, in percent from the left: the sketch is on its left and the finished site on its right. */
const REST = 22;

/** Wireframes of the three sites, on a 760 by 361 sheet: the first is also in the hero. */
const WIREFRAMES = [
  [roughBox(24, 20, 90, 26, 3), scribble(520, 34, 200, 5), 'M150 300c-70-30-60-150 20-190s180 0 170 90-120 130-190 100z', 'M232 130a34 34 0 1 1-1 0zM180 262c6-74 98-74 106 0', scribble(440, 130, 270, 8), scribble(480, 170, 230, 12), roughBox(560, 220, 150, 54, 20)],
  [scribble(250, 44, 260, 4), roughBox(40, 90, 190, 210, 7), roughBox(285, 90, 190, 210, 27), roughBox(530, 90, 190, 210, 47), 'M135 150a30 30 0 1 1-1 0zM110 226q26 22 52 0M380 150l34 58h-68zM356 232q24 20 48 0M600 160h50v50h-50zM602 234q24 18 48 0', scribble(80, 330, 600, 33)],
  [scribble(40, 36, 150, 6), roughLine([30, 70], [730, 70], 14), 'M380 110l70 54-70 96-70-96zM310 164h140M380 110l-24 54 24 96 24-96z', scribble(70, 170, 170, 21), scribble(70, 210, 130, 25), roughBox(560, 150, 140, 52, 31), 'M330 306q50-26 100 0'],
];

const MARKS = [
  'M8 66c18-34 36-34 54 0s36 34 54 0 30-34 40-14M20 104c14-22 28-22 42 0s28 22 42 0 24-22 34-8',
  'M82 138C20 96 4 62 20 36s50-20 62 12c14-34 50-36 62-8s-6 60-66 100',
  'M82 10l54 46-54 88-56-86zM26 58l110-2M82 10L62 57l20 87 22-87z',
  'M54 52c2-40 66-42 62-2-2 26-34 26-34 56M82 132a5 5 0 1 0 1 0M20 90c-16-60 30-90 70-84s70 60 42 104',
];

const Lines = ({ paths }: { paths: string[] }) =>
  paths.map((d, i) => <path key={d} d={d} pathLength={1} style={{ '--turn': i } as CSSProperties} />);

/** Direction 2. A sketch on paper, and a broom that sweeps it into a finished site. */
export default function Doodle() {
  const lang = useLang();
  const { home, feelings, work, projects: gallery, common } = useT();
  const { choice, choose } = useStory();
  const [at, setAt] = useState<number | null>(null);

  const drag = (e: PointerEvent<HTMLElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.parentElement!.getBoundingClientRect();
    setAt(Math.round(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100))));
  };

  return (
    <>
      <section className={styles.hero} data-held={at !== null || undefined} style={{ '--doodle-cut': `${at ?? REST}%` } as CSSProperties}>
        <div className={styles.done}>
          <div className={styles.words}>
            <h1 className={styles.title}>
              <span className='topic'>{home.topic} </span>
              {home.title.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
            <p className={styles.lead}>{home.lead}</p>
            <Actions />
          </div>
          <div className={styles.screen}>
            <Image src={featured[0].img} alt='' width={1518} height={721} sizes='(min-width: 900px) 50vw, 92vw' priority />
          </div>
        </div>
        <div className={styles.sketch} aria-hidden='true'>
          <div className={styles.words}>
            <div className={styles.title}>
              <span className='topic'>{home.topic}</span>
              {home.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <svg viewBox='0 0 600 200' className={styles.notes}>
              <Lines paths={[scribble(120, 24, 470, 3), scribble(200, 64, 390, 9), roughBox(360, 110, 230, 66, 5), roughBox(100, 110, 230, 66, 25)]} />
            </svg>
          </div>
          <div className={styles.screen}>
            <svg viewBox='0 0 760 361'>
              <Lines paths={[roughBox(6, 6, 748, 349, 2), ...WIREFRAMES[0]]} />
            </svg>
          </div>
        </div>
        {/* The slider is for the keyboard and for screen readers. The pointer drags the broom itself. */}
        <input
          type='range'
          dir='ltr'
          min={0}
          max={100}
          value={at ?? REST}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label='לגרור את המטאטא מסקיצה לאתר'
          aria-valuetext={`${100 - (at ?? REST)} אחוז אתר`}
          className={`srOnly ${styles.slider}`}
        />
        <span className={styles.broom} aria-hidden='true' onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag} />
      </section>

      <section className={styles.paper} aria-labelledby='feelings'>
        <h2 id='feelings' className={shared.title}>
          {feelings.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p id='feelings-ask' className={styles.ask}>
          {feelings.ask}
        </p>
        <div role='group' aria-labelledby='feelings-ask' className={styles.marks}>
          {MARKS.map((mark, i) => {
            const value = i < 3 ? i : 'unsure';
            return (
              <button key={mark} type='button' aria-pressed={choice === value} onClick={() => choose(value)}>
                <svg viewBox='0 0 160 152' aria-hidden='true'>
                  <path d='M4 84l150-60M2 104L158 44M8 124L156 66M20 140l130-50' pathLength={1} className={styles.marker} />
                  <path d={mark} pathLength={1} />
                </svg>
                {i < 3 ? feelings.options[i].word : feelings.unsure}
              </button>
            );
          })}
        </div>
        <p role='status' className={styles.reply}>
          {choice === 'unsure' && feelings.unsureReply}
        </p>

        <h2 id='work' className={`${shared.title} ${styles.air}`}>
          {work.title}
        </h2>
        <ul className={styles.sites}>
          {featured.map(({ url, img, alt, name }, i) => (
            <li key={url}>
              <a id={siteId(i)} href={url} target='_blank' rel='noopener noreferrer'>
                <span className={styles.sheet}>
                  <Image src={img} alt={alt[lang]} width={1518} height={721} sizes='(min-width: 900px) 60vw, 92vw' />
                  <svg viewBox='0 0 760 361' aria-hidden='true'>
                    <Lines paths={WIREFRAMES[i]} />
                  </svg>
                </span>
                <span className={styles.visit}>{gallery.visit}</span>
                <span className='srOnly'>
                  {' '}
                  {name[lang]} {common.newTab}
                </span>
              </a>
              <div>
                <h3>{feelings.options[i].word}</h3>
                <p>{feelings.options[i].line}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

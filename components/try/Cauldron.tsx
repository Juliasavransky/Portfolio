import Image from 'next/image';
import { useRef, useState } from 'react';
import Actions from './Actions';
import styles from './Cauldron.module.css';
import shared from './Try.module.css';
import { isStill, useStory } from './useStory';
import { featured, siteId } from '@/components/Work';
import { useLang, useT } from '@/lib/i18n';

const MOODS = [
  { id: 'calm', word: 'רגוע' },
  { id: 'bold', word: 'נועז' },
  { id: 'touching', word: 'נוגע ללב' },
  { id: 'sacred', word: 'קדוש' },
];

/** Bottles for the shelf: outline, and the liquid inside. */
const BOTTLES = [
  { glass: 'M44 12h32v40c30 12 44 36 44 62 0 34-26 54-60 54S0 148 0 114c0-26 14-50 44-62z', fill: 'M4 104h112c6 40-22 60-56 60S-2 144 4 104z' },
  { glass: 'M46 12h28v34l46 106c4 10-2 16-12 16H12c-10 0-16-6-12-16L46 46z', fill: 'M27 96h66l24 58c2 6-2 10-8 10H11c-6 0-10-4-8-10z' },
  { glass: 'M42 12h36v28h22c8 0 12 4 12 12v104c0 8-4 12-12 12H20c-8 0-12-4-12-12V52c0-8 4-12 12-12h22z', fill: 'M12 76h96v78c0 6-4 10-10 10H22c-6 0-10-4-10-10z' },
  { glass: 'M48 12h24v50l40 40c6 6 6 14 0 20l-40 40c-8 8-16 8-24 0L8 122c-6-6-6-14 0-20l40-40z', fill: 'M10 106h100c6 6 4 10 0 14l-40 40c-7 6-13 6-20 0l-40-40c-4-4-6-8 0-14z' },
];

/** Direction 1. A word thrown into the pot changes the letters and the colours of the whole opening. */
export default function Cauldron() {
  const lang = useLang();
  const { home, feelings, work, projects: gallery, common } = useT();
  const { choice, open, setOpen, choose } = useStory();
  const [[before, mood], setMoods] = useState(['plain', 'plain']);
  const hero = useRef<HTMLElement>(null);
  const brew = useRef<SVGEllipseElement>(null);

  const throwIn = async (id: string, button: HTMLElement) => {
    if (id === mood) return;
    if (!isStill()) {
      const from = button.getBoundingClientRect();
      const to = brew.current!.getBoundingClientRect();
      const x = to.x + to.width / 2 - from.x - from.width / 2;
      const y = to.y + to.height / 2 - from.y - from.height / 2;
      await button.animate(
        [
          { transform: 'none', easing: 'cubic-bezier(0.2, 0.7, 0.5, 1)' },
          { transform: `translate(${x * 0.55}px, -5rem) rotate(-14deg)`, easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' },
          { transform: `translate(${x}px, ${y}px) rotate(20deg) scale(0.3)`, opacity: 1, offset: 0.97 },
          { transform: `translate(${x}px, ${y}px) scale(0.1)`, opacity: 0 },
        ],
        { duration: 620 },
      ).finished;
      button.animate([{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 250, fill: 'backwards' });
    }
    setMoods([mood, id]);
  };

  return (
    <>
      <section ref={hero} className={styles.hero} data-mood={mood}>
        <div className={styles.flood} data-mood={before} />
        <div key={mood} className={`${styles.flood} ${styles.fresh}`} data-mood={mood} />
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
        <div className={styles.kitchen}>
          <p id='pot' className={styles.ask}>
            מה לזרוק לקדרה?
          </p>
          <div role='group' aria-labelledby='pot' className={styles.herbs}>
            {MOODS.map(({ id, word }) => (
              <button key={id} type='button' aria-pressed={mood === id} onClick={(e) => throwIn(id, e.currentTarget)}>
                {word}
              </button>
            ))}
          </div>
          <svg viewBox='0 0 640 470' className={styles.pot} aria-hidden='true'>
            <g key={mood} className={styles.steam}>
              <path d='M210 88c-40-30 34-48 0-84' />
              <path d='M322 74c-44-30 40-50 4-92' />
              <path d='M432 90c-36-28 34-44 2-78' />
            </g>
            <text x='6' y='300' className={styles.brace}>{'{'}</text>
            <text x='634' y='300' textAnchor='end' className={styles.brace}>{'}'}</text>
            <path d='M170 400l-34 84M470 400l34 84' className={styles.leg} />
            <ellipse cx='320' cy='130' rx='252' ry='50' className={styles.rim} />
            <ellipse ref={brew} cx='320' cy='134' rx='222' ry='35' className={styles.brew} />
            <g key={`${mood}-foam`} className={styles.foam}>
              <circle cx='220' cy='126' r='20' />
              <circle cx='300' cy='118' r='28' />
              <circle cx='384' cy='124' r='22' />
              <circle cx='440' cy='132' r='13' />
              <circle cx='262' cy='140' r='12' />
            </g>
            <path d='M68 130c0 30 110 54 252 54s252-24 252-54c10 24 24 62 24 118 0 124-120 198-276 198S44 372 44 248c0-56 14-94 24-118z' className={styles.belly} />
            <path d='M92 220c-14 74 14 130 66 168' className={styles.shine} />
            <text x='320' y='348' textAnchor='middle' className={styles.mark}>{'</>'}</text>
          </svg>
        </div>
        <p role='status' className='srOnly'>
          {mood !== 'plain' && `הכותרת קיבלה מראה ${MOODS.find(({ id }) => id === mood)!.word}`}
        </p>
      </section>

      <section className={styles.feelings} aria-labelledby='feelings'>
        <h2 id='feelings' className={shared.title}>
          {feelings.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p id='feelings-ask' className={styles.lead}>
          {feelings.ask}
        </p>
        <div role='group' aria-labelledby='feelings-ask' className={styles.shelf}>
          {BOTTLES.map(({ glass, fill }, i) => {
            const value = i < 3 ? i : 'unsure';
            return (
              <button key={glass} type='button' aria-pressed={choice === value} onClick={() => choose(value)}>
                <svg viewBox='-6 -4 132 178' aria-hidden='true'>
                  <path d={fill} className={styles.liquid} />
                  <path d={glass} className={styles.glass} />
                  <path d='M42 0h36v16H42z' className={styles.cork} />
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

      <section className={styles.live} aria-labelledby='work'>
        <h2 id='work' className={shared.title}>
          {work.title}
        </h2>
        <ul className={styles.bubbles}>
          {featured.map(({ url, img, alt, name }, i) => (
            <li key={url} data-open={open === i || undefined}>
              <button id={siteId(i)} type='button' aria-expanded={open === i} aria-label={`${feelings.options[i].word}: ${name[lang]}`} onClick={() => setOpen(i)}>
                <Image src={img} alt={alt[lang]} width={1518} height={721} sizes='(min-width: 900px) 55vw, 92vw' />
              </button>
              <h3>{feelings.options[i].word}</h3>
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

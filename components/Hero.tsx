import Link from 'next/link';
import { useRef, useState } from 'react';
import styles from './Hero.module.css';
import { goToSite, isSite } from './Work';
import { hasOption } from '@/lib/a11y';
import { FEELINGS, type Feeling } from '@/lib/feelings';
import { useLang, useT } from '@/lib/i18n';

const POUR_MS = 900;

/** The glass, and the liquid inside it. */
const BOTTLES: Record<Feeling, [glass: string, liquid: string]> = {
  calm: ['M44 12h32v40c30 12 44 36 44 62 0 34-26 54-60 54S0 148 0 114c0-26 14-50 44-62z', 'M4 104h112c6 40-22 60-56 60S-2 144 4 104z'],
  bold: ['M46 12h28v38l38-10-20 46 26 34-40 10-18 38-18-38-40-10 26-34L8 40l38 10z', 'M22 96h76l14 21-37 9-15 32-15-32-37-9z'],
  touching: ['M46 12h28v34l46 106c4 10-2 16-12 16H12c-10 0-16-6-12-16L46 46z', 'M27 96h66l24 58c2 6-2 10-8 10H11c-6 0-10-4-8-10z'],
  sacred: ['M48 12h24v50l40 40c6 6 6 14 0 20l-40 40c-8 8-16 8-24 0L8 122c-6-6-6-14 0-20l40-40z', 'M10 106h100c6 6 4 10 0 14l-40 40c-7 6-13 6-20 0l-40-40c-4-4-6-8 0-14z'],
  unsure: ['M42 12h36v28h22c8 0 12 4 12 12v104c0 8-4 12-12 12H20c-8 0-12-4-12-12V52c0-8 4-12 12-12h22z', 'M12 76h96v78c0 6-4 10-10 10H22c-6 0-10-4-10-10z'],
};

type Props = { choice: Feeling | null; onChoose: (feeling: Feeling) => void };

/**
 * The opening: a feeling poured into the cauldron changes the letters and the colours of the whole screen.
 * That is what a site built around a feeling means, shown and not explained.
 */
export default function Hero({ choice, onChoose }: Props) {
  const lang = useLang();
  const { home, feelings: t } = useT();
  /** The look that the new colour covers while it spreads. */
  const [before, setBefore] = useState<Feeling | null>(null);
  const brew = useRef<SVGEllipseElement>(null);
  const busy = useRef(false);

  const pour = async (feeling: Feeling, bottle: Element) => {
    if (busy.current || feeling === choice) return;
    if (!hasOption('still') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      busy.current = true;
      const from = bottle.getBoundingClientRect();
      const to = brew.current!.getBoundingClientRect();
      // It stops above the pot, a little to the side, so its neck is over the middle.
      const x = to.x + to.width / 2 - from.x - from.width / 2 - from.height * 0.45;
      const y = to.y - from.y - from.height * 0.95;
      const over = `translate(${x}px, ${y}px)`;
      bottle.animate(
        [
          { transform: 'none', easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
          { transform: `${over} rotate(20deg)`, offset: 0.4, easing: 'ease-in-out' },
          { transform: `${over} rotate(118deg)`, offset: 0.62 },
          { transform: `${over} rotate(118deg)`, offset: 0.72, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
          { transform: 'none' },
        ],
        { duration: POUR_MS },
      );
      await new Promise((done) => setTimeout(done, POUR_MS * 0.6));
      busy.current = false;
    }
    setBefore(choice);
    onChoose(feeling);
  };

  return (
    <section className={styles.hero} data-mood={choice ?? undefined}>
      <div className={styles.flood} data-mood={before ?? undefined} />
      {choice && <div key={choice} className={`${styles.flood} ${styles.fresh}`} data-mood={choice} />}
      <div className={styles.words}>
        <h1 className={styles.title}>
          <span className='topic'>{home.topic} </span>
          {home.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p className={styles.lead}>{home.lead}</p>
        <div className={styles.actions}>
          <Link href={`/${lang}/contact`} className='pressable'>
            {home.cta}
          </Link>
          <Link href={`/${lang}/projects`} className='pressable'>
            {home.work}
          </Link>
        </div>
      </div>

      <div className={styles.kitchen}>
        <h2 className={styles.easy}>
          {t.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p role='status' className={styles.ask}>
          {choice === null ? (
            t.ask
          ) : isSite(choice) ? (
            <button type='button' onClick={() => goToSite(choice)}>
              {t.reply.replace('{word}', t.words[choice])}
            </button>
          ) : (
            <Link href={`/${lang}/contact`}>{choice === 'bold' ? t.boldReply : t.unsureReply}</Link>
          )}
        </p>
        <div role='group' aria-label={t.ask} className={styles.shelf}>
          {FEELINGS.map((feeling) => {
            const [glass, liquid] = BOTTLES[feeling];
            return (
              <button key={feeling} type='button' aria-pressed={choice === feeling} onClick={(e) => pour(feeling, e.currentTarget.firstElementChild!)}>
                <svg viewBox='-6 -4 132 178' aria-hidden='true'>
                  <path d={liquid} className={styles.liquid} />
                  <path d={glass} className={styles.glass} />
                </svg>
                <span>{t.words[feeling]}</span>
              </button>
            );
          })}
        </div>
        <svg viewBox='0 60 640 410' className={styles.pot} aria-hidden='true'>
          <path d='M170 400l-34 84M470 400l34 84' className={styles.leg} />
          <path d='M62 200c-60-8-60 92 0 84M578 200c60-8 60 92 0 84' className={styles.handle} />
          <ellipse cx='320' cy='130' rx='252' ry='50' className={styles.rim} />
          <ellipse ref={brew} cx='320' cy='134' rx='222' ry='35' className={styles.brew} />
          <g key={choice} className={styles.foam}>
            <circle cx='220' cy='126' r='20' />
            <circle cx='300' cy='118' r='28' />
            <circle cx='384' cy='124' r='22' />
            <circle cx='440' cy='132' r='13' />
            <circle cx='262' cy='140' r='12' />
          </g>
          <path d='M68 130c0 30 110 54 252 54s252-24 252-54c10 24 24 62 24 118 0 124-120 198-276 198S44 372 44 248c0-56 14-94 24-118z' className={styles.belly} />
          <path d='M92 220c-14 74 14 130 66 168' className={styles.shine} />
          <text x='320' y='348' textAnchor='middle' className={styles.mark}>
            {'</>'}
          </text>
        </svg>
      </div>
    </section>
  );
}

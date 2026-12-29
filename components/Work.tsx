import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, FocusEvent } from 'react';
import styles from './Work.module.css';
import { projects } from '@/data/projects';
import { useLang, useT } from '@/lib/i18n';
import { HANDS } from '@/lib/keyboard';

/** The home page shows three client sites. The booklet waits for the municipality's approval. */
const FEATURED = ['kerenSite', 'inclusiveVoices', 'havayaGems'];
const featured = projects.filter(({ img }) => FEATURED.some((name) => img.includes(name)));

/** The panels cover each other, so a panel that gets keyboard focus is scrolled back into sight. */
const uncover = ({ currentTarget, target }: FocusEvent<HTMLElement>) => {
  if (!target.matches(':focus-visible') || getComputedStyle(currentTarget).position !== 'sticky') return;
  const list = currentTarget.parentElement!;
  const before = [...list.children].slice(0, [...list.children].indexOf(currentTarget)) as HTMLElement[];
  const gap = parseFloat(getComputedStyle(list).rowGap);
  const start = list.getBoundingClientRect().top + before.reduce((sum, { offsetHeight }) => sum + offsetHeight + gap, 0);
  window.scrollBy({ top: start - parseFloat(getComputedStyle(currentTarget).top), behavior: 'instant' });
};

/** The title on the keys of the drawn keyboard: the last word has a row of its own. */
const rowsOf = (title: string) => {
  const words = title.split(' ');
  return [words.slice(0, -1).join(' '), words.at(-1)!];
};

/** The desk of the opening goes on: its hands come out from under the title, and each site is on a screen like the one above. */
export default function Work() {
  const lang = useLang();
  const { work: t, projects: gallery, common } = useT();
  const rows = rowsOf(t.title);
  return (
    <section className={styles.section} aria-labelledby='work'>
      <h2 id='work' className={styles.title}>
        <span className='srOnly'>{t.title}</span>
        {rows.map((row, r) => (
          <span key={row} className={styles.row} aria-hidden='true'>
            {[...row].map((letter, i) => (
              <span key={i} className={styles.key} data-blank={letter === ' '} style={{ '--i': r * rows[0].length + i } as CSSProperties}>
                {letter}
              </span>
            ))}
            {r === rows.length - 1 && (
              <span className={styles.key} data-blank data-down>
                <svg viewBox='0 0 24 24'>
                  <path d='M12 3v17M4.500 13 12 20.500 19.500 13' />
                </svg>
              </span>
            )}
          </span>
        ))}
      </h2>
      <ul className={styles.stack}>
        {featured.map(({ url, img, alt, name, summary }) => (
          <li key={url} onFocus={uncover}>
            <a href={url} target='_blank' rel='noopener noreferrer' className={styles.monitor}>
              <span className={styles.bar} aria-hidden='true' />
              <Image
                className={styles.site}
                src={img}
                alt={alt[lang]}
                width={1518}
                height={721}
                sizes='(min-width: 1100px) 66rem, 92vw'
              />
              <div className={styles.words}>
                <h3>{name[lang]}</h3>
                <p>{summary[lang]}</p>
                <span className={styles.enter}>
                  <span className={styles.enterKey}>
                    {gallery.visit}
                    <svg viewBox='0 0 24 24' aria-hidden='true'>
                      <path d='M20 5v8H5M10 7.500 4.500 13l5.500 5.500' />
                    </svg>
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={HANDS.right.src} width={HANDS.right.width} height={HANDS.right.height} alt='' loading='lazy' />
                </span>
              </div>
              <span className='srOnly'>{common.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
      <Link href={`/${lang}/projects`} className={styles.all}>
        {t.all}
      </Link>
    </section>
  );
}

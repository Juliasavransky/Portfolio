import Image from 'next/image';
import Link from 'next/link';
import { type FocusEvent, Fragment } from 'react';
import styles from './Work.module.css';
import { projects } from '@/data/projects';
import { useLang, useT } from '@/lib/i18n';

/** The home page shows three client sites. The booklet waits for the municipality's approval. */
const FEATURED = ['kerenSite', 'inclusiveVoices', 'havayaGems'];
const featured = projects.filter(({ img }) => FEATURED.some((name) => img.includes(name)));
/** Details of client sites, shown between the words of the title. */
const DETAILS = ['titleVoices', 'titleCouture'];

/** The panels cover each other, so a panel that gets keyboard focus is scrolled back into sight. */
const uncover = ({ currentTarget, target }: FocusEvent<HTMLElement>) => {
  if (!target.matches(':focus-visible') || getComputedStyle(currentTarget).position !== 'sticky') return;
  const list = currentTarget.parentElement!;
  const before = [...list.children].slice(0, [...list.children].indexOf(currentTarget)) as HTMLElement[];
  const gap = parseFloat(getComputedStyle(list).rowGap);
  const start = list.getBoundingClientRect().top + before.reduce((sum, { offsetHeight }) => sum + offsetHeight + gap, 0);
  window.scrollBy({ top: start - parseFloat(getComputedStyle(currentTarget).top), behavior: 'instant' });
};

export default function Work() {
  const lang = useLang();
  const { work: t, common } = useT();
  return (
    <section className={styles.section} aria-labelledby='work'>
      <h2 id='work' className={styles.title}>
        {t.title.split(' ').map((word, i) => (
          <Fragment key={word}>
            {i > 0 && (
              <>
                {' '}
                <Image src={`/images/${DETAILS[i - 1]}.jpg`} alt='' width={530} height={246} sizes='15rem' />{' '}
              </>
            )}
            {word}
          </Fragment>
        ))}
      </h2>
      <ul className={styles.stack}>
        {featured.map(({ url, img, alt, name, summary }) => (
          <li key={url} onFocus={uncover}>
            <a href={url} target='_blank' rel='noopener noreferrer' className={styles.panel}>
              <div className={styles.words}>
                <h3>{name[lang]}</h3>
                <p>{summary[lang]}</p>
              </div>
              <div className={styles.frame}>
                <Image src={img} alt={alt[lang]} width={1518} height={721} sizes='(min-width: 900px) 84vw, 92vw' />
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

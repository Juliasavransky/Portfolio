import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { flushSync } from 'react-dom';
import styles from './Work.module.css';
import { projects } from '@/data/projects';
import { hasOption } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';

/** Three client sites, in the order of the feelings in i18n. The booklet waits for the municipality's approval. */
const FEATURED = ['kerenSite', 'inclusiveVoices', 'havayaGems'];
export const featured = FEATURED.map((name) => projects.find(({ img }) => img.includes(name))!);
/** Details of client sites, shown between the words of the title. */
const DETAILS = ['titleVoices', 'titleCouture'];

export const siteId = (i: number) => `site-${i}`;
const scrollTo = (item: Element) => {
  const still = hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  item.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
};

/** Moves the page to an open site, and the focus with it, so a keyboard or a screen reader goes on from there. */
export const goToSite = (i: number) => {
  const tab = document.getElementById(siteId(i))!;
  tab.focus({ preventScroll: true });
  scrollTo(tab.closest('li')!);
};

type Props = { open: number; onOpen: (i: number) => void };

/** One site is open and the others wait beside it, each under the feeling it was built around. */
export default function Work({ open, onOpen }: Props) {
  const lang = useLang();
  const { work: t, feelings, projects: gallery, common } = useT();

  const show = (i: number) => {
    flushSync(() => onOpen(i));
    // On a phone the site that closed above may have pulled this one off the screen.
    const item = document.getElementById(siteId(i))!.closest('li')!;
    const { top } = item.getBoundingClientRect();
    if (top < 0) scrollTo(item);
  };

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
      <ul className={styles.sites}>
        {featured.map(({ url, img, alt, name, summary }, i) => (
          <li key={url} className={styles.site} data-open={open === i || undefined}>
            <h3>
              <button id={siteId(i)} type='button' className={styles.tab} aria-expanded={open === i} aria-controls={`${siteId(i)}-body`} onClick={() => show(i)}>
                <span className={styles.word}>{feelings.options[i].word}</span> <span className={styles.name}>{name[lang]}</span>
              </button>
            </h3>
            <div id={`${siteId(i)}-body`} className={styles.body}>
              <p className={styles.line}>{feelings.options[i].line}</p>
              <a href={url} target='_blank' rel='noopener noreferrer' className={styles.link}>
                <span className={styles.frame}>
                  <Image src={img} alt={alt[lang]} width={1518} height={721} sizes='(min-width: 900px) 70vw, 92vw' />
                </span>
                <span className={styles.visit}>{gallery.visit}</span>
                <span className='srOnly'>
                  {name[lang]} {common.newTab}
                </span>
              </a>
              <p>{summary[lang]}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link href={`/${lang}/projects`} className={styles.all}>
        {t.all}
      </Link>
      <h3 className={styles.how}>{t.how}</h3>
      <ol className={styles.steps}>
        {t.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <Link href={`/${lang}/process`} className={styles.all}>
        {t.process}
      </Link>
    </section>
  );
}

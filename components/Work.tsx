import Image from 'next/image';
import Link from 'next/link';
import styles from './Work.module.css';
import { projects } from '@/data/projects';
import { hasOption } from '@/lib/a11y';
import type { Feeling } from '@/lib/feelings';
import { useLang, useT } from '@/lib/i18n';

/** Client sites, each under the feeling it was built around. The booklet waits for the municipality's approval. */
const SITES = [
  ['calm', 'kerenSite'],
  ['touching', 'inclusiveVoices'],
  ['sacred', 'havayaGems'],
] as const;
export type Site = (typeof SITES)[number][0];
export const isSite = (feeling: Feeling): feeling is Site => SITES.some(([site]) => site === feeling);

const siteId = (site: Site) => `site-${site}`;
const scrollTo = (site: Site) => {
  const still = hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(siteId(site))!.closest('li')!.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' });
};

/** Moves the page to a site, and the focus with it, so a keyboard or a screen reader goes on from there. */
export const goToSite = (site: Site) => {
  document.getElementById(siteId(site))!.focus({ preventScroll: true });
  scrollTo(site);
};

type Props = { open: Site; onOpen: (site: Site) => void };

/** Sites float up in bubbles. The open one bursts into its full shape. */
export default function Work({ open, onOpen }: Props) {
  const lang = useLang();
  const { work: t, feelings, projects: gallery, common } = useT();

  return (
    <section className={styles.section} aria-labelledby='work'>
      <h2 id='work' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.sites}>
        {SITES.map(([site, picture]) => {
          const { url, img, alt, name, summary } = projects.find((project) => project.img.includes(picture))!;
          return (
            <li key={site} className={styles.site} data-open={open === site || undefined}>
              <button
                id={siteId(site)}
                type='button'
                className={styles.bubble}
                aria-expanded={open === site}
                aria-controls={`${siteId(site)}-body`}
                aria-label={`${feelings.words[site]}: ${name[lang]}`}
                onClick={() => onOpen(site)}
              >
                <Image src={img} alt={alt[lang]} width={1518} height={721} sizes='(min-width: 900px) 55vw, 92vw' />
              </button>
              <h3 className={styles.word}>{feelings.words[site]}</h3>
              <div id={`${siteId(site)}-body`} className={styles.body} hidden={open !== site}>
                <p className={styles.line}>{feelings.lines[site]}</p>
                <p>{summary[lang]}</p>
                <a href={url} target='_blank' rel='noopener noreferrer' className={styles.more}>
                  {gallery.visit}
                  <span className='srOnly'>
                    {' '}
                    {name[lang]} {common.newTab}
                  </span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <Link href={`/${lang}/projects`} className={styles.more}>
        {t.all}
      </Link>
      <h3 className={styles.how}>{t.how}</h3>
      <ol className={styles.steps}>
        {t.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <Link href={`/${lang}/process`} className={styles.more}>
        {t.process}
      </Link>
    </section>
  );
}

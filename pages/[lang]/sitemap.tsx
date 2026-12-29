import Link from 'next/link';
import Seo from '@/components/Seo';
import { INFO_PAGES, langPaths, langProps, PAGES, useLang, useT } from '@/lib/i18n';
import styles from '@/styles/sitemap.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

/** The map for visitors. The one for search engines is public/sitemap.xml: a new page goes into both. */
export default function Sitemap() {
  const lang = useLang();
  const { sitemap: t, nav, footer, meta } = useT();
  const other = lang === 'he' ? 'en' : 'he';
  const groups = [
    { title: footer.site, pages: PAGES.map((page) => ({ page, name: nav[page] })) },
    {
      title: footer.info,
      pages: INFO_PAGES.filter((page) => page !== 'sitemap').map((page) => ({ page, name: footer[page] })),
    },
  ];

  return (
    <div className='page'>
      <Seo page='sitemap' />
      <h1>{t.title}</h1>
      <p className='lead'>{t.lead}</p>
      <div className={styles.groups}>
        {groups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <ul className={styles.list}>
              {group.pages.map(({ page, name }) => (
                <li key={page}>
                  <Link href={`/${lang}/${page}`} className={styles.link}>
                    {name}
                  </Link>
                  <p>{meta[page].description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className='after'>
        {/* A full load, so the server sets lang and dir on <html>. */}
        <a href={`/${other}/sitemap`} hrefLang={other} lang={other}>
          {nav.otherLang}
        </a>
      </p>
    </div>
  );
}

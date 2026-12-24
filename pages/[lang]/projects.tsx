import Image from 'next/image';
import { useState } from 'react';
import Seo from '@/components/Seo';
import { type Category, projects, shownCategories } from '@/data/projects';
import { langPaths, langProps, useLang, useT } from '@/lib/i18n';
import styles from '@/styles/projects.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Projects() {
  const lang = useLang();
  const { projects: t, common } = useT();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const shown = projects.filter(({ category }) => filter === 'all' || category === filter);

  return (
    <div className='page'>
      <Seo page='projects' />
      <h1>{t.title}</h1>
      <p className='lead'>{t.lead}</p>
      <div className={styles.filter} role='group' aria-label={t.filter}>
        {(['all', ...shownCategories] as const).map((category) => (
          <button key={category} type='button' aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {t.categories[category]}
          </button>
        ))}
      </div>
      <p className='srOnly' role='status'>
        {t.count.replace('{n}', String(shown.length))}
      </p>
      {/* The key replays the entrance when the filter changes. */}
      <ul key={filter} className={styles.grid}>
        {shown.map((project, i) => (
          <li key={project.url}>
            <a href={project.url} target='_blank' rel='noopener noreferrer'>
              <Image src={project.img} alt='' width={1518} height={721} sizes='(min-width: 800px) 36rem, 92vw' priority={i < 2} />
              <h2>{project.name[lang]}</h2>
              <span className='srOnly'>{common.newTab}</span>
            </a>
            <p>{project.summary[lang]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useState } from 'react';
import Closing from '@/components/Closing';
import ProjectCard from '@/components/ProjectCard';
import Seo from '@/components/Seo';
import { CATEGORIES, type Category, projects } from '@/data/projects';
import { langPaths, langProps, useT } from '@/lib/i18n';
import styles from '@/styles/projects.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Projects() {
  const { projects: t } = useT();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const shown = projects.filter(({ category }) => filter === 'all' || category === filter);

  return (
    <>
      <div className='page'>
        <Seo page='projects' />
        <h1>{t.title}</h1>
        <p className='lead'>{t.lead}</p>
        <div className={styles.filter} role='group' aria-label={t.filter}>
          {(['all', ...CATEGORIES] as const).map((category) => (
            <button key={category} type='button' className='pressable' aria-pressed={filter === category} onClick={() => setFilter(category)}>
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
            <ProjectCard key={project.url} project={project} sizes='(min-width: 800px) 60vw, 92vw' priority={i === 0} />
          ))}
        </ul>
      </div>
      <Closing />
    </>
  );
}

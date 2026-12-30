import { useState } from 'react';
import Closing from '@/components/Closing';
import Dots from '@/components/Dots';
import HiddenCrystal from '@/components/HiddenCrystal';
import PolaroidLine from '@/components/PolaroidLine';
import Seo from '@/components/Seo';
import { CATEGORIES, type Category, projects } from '@/data/projects';
import { langPaths, langProps, useT } from '@/lib/i18n';
import styles from '@/styles/projects.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Projects() {
  const { projects: t } = useT();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const shown = projects.filter(({ categories }) => filter === 'all' || categories.includes(filter));

  return (
    <>
      <div className='page'>
        <Seo page='projects' />
        <h1>
          <span className='topic'>{t.topic} </span>
          {t.title}
        </h1>
        <p className='lead'>{t.lead}</p>
        <div className={styles.filter} role='group' aria-label={t.filter}>
          {(['all', ...CATEGORIES] as const).map((category) => (
            <button key={category} type='button' aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {t.categories[category]}
            </button>
          ))}
        </div>
        <p className='srOnly' role='status'>
          {t.count.replace('{n}', String(shown.length))}
        </p>
        {/* The key hangs a new string when the filter changes. */}
        <PolaroidLine key={filter} projects={shown} />
        <HiddenCrystal name='spiral' />
      </div>
      <Dots color='bg' />
      <Closing />
    </>
  );
}

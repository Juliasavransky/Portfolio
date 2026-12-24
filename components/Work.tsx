import Link from 'next/link';
import ProjectCard from './ProjectCard';
import styles from './Work.module.css';
import { projects } from '@/data/projects';
import { useLang, useT } from '@/lib/i18n';

/** The home page shows three client sites. The booklet waits for the municipality's approval. */
const FEATURED = ['kerenSite', 'inclusiveVoices', 'havayaGems'];
/** The first card is taller than the others, so it has its own screenshot. */
const featured = projects
  .filter(({ img }) => FEATURED.some((name) => img.includes(name)))
  .map((project, i) => (i === 0 ? { ...project, img: '/images/kerenHome.jpg' } : project));

export default function Work() {
  const lang = useLang();
  const { work: t } = useT();
  return (
    <section className={styles.section} aria-labelledby='work'>
      <h2 id='work' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.list}>
        {featured.map((project) => (
          <ProjectCard key={project.url} project={project} as='h3' sizes='(min-width: 900px) 56vw, 92vw' className={styles.item} />
        ))}
      </ul>
      <Link href={`/${lang}/projects`} className={styles.all}>
        {t.all}
      </Link>
    </section>
  );
}

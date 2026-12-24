import Image from 'next/image';
import Seo from '@/components/Seo';
import { projects } from '@/data/projects';
import { langPaths, langProps, useLang, useT } from '@/lib/i18n';
import styles from '@/styles/projects.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Projects() {
  const lang = useLang();
  const { projects: t, common } = useT();
  return (
    <div className='page'>
      <Seo page='projects' />
      <h1>{t.title}</h1>
      <p className='lead'>{t.lead}</p>
      <ul className={styles.grid}>
        {projects.map((project, i) => (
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

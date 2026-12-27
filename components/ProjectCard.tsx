import Image from 'next/image';
import styles from './ProjectCard.module.css';
import type { Project } from '@/data/projects';
import { useLang, useT } from '@/lib/i18n';

type Props = { project: Project; sizes: string; priority?: boolean };

export default function ProjectCard({ project, sizes, priority }: Props) {
  const lang = useLang();
  const { common } = useT();
  return (
    <li className={styles.card}>
      <a href={project.url} target='_blank' rel='noopener noreferrer' className={styles.link}>
        <span className={styles.frame}>
          <Image src={project.img} alt='' width={1518} height={721} sizes={sizes} priority={priority} />
        </span>
        <h2 className={styles.name}>{project.name[lang]}</h2>
        <span className='srOnly'>{common.newTab}</span>
      </a>
      <p>{project.summary[lang]}</p>
    </li>
  );
}

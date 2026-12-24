import Image from 'next/image';
import styles from './Clients.module.css';
import { clients } from '@/data/clients';
import { useLang, useT } from '@/lib/i18n';

export default function Clients() {
  const lang = useLang();
  const { clients: t, common } = useT();

  return (
    <section className={styles.section} aria-labelledby='clients'>
      <h2 id='clients' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.list}>
        {clients.map(({ name, logo, url, width, height }) => {
          const image = <Image src={logo} alt={name[lang]} width={width} height={height} />;
          return (
            <li key={logo}>
              {url ? (
                <a href={url} target='_blank' rel='noopener noreferrer'>
                  {image}
                  <span className='srOnly'>{common.newTab}</span>
                </a>
              ) : (
                image
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

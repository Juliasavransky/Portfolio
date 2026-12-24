import Image from 'next/image';
import styles from './Clients.module.css';
import { clients } from '@/data/clients';
import { useLang, useT } from '@/lib/i18n';

export default function Clients() {
  const lang = useLang();
  const { clients: t } = useT();

  return (
    <section className={styles.section} aria-labelledby='clients'>
      <h2 id='clients' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.list}>
        {clients.map(({ name, logo, width, height }) => (
          <li key={logo}>
            <Image src={logo} alt={name[lang]} width={width} height={height} />
          </li>
        ))}
      </ul>
    </section>
  );
}

import Link from 'next/link';
import Doodle from '@/components/Doodle';
import SecretSigns from '@/components/SecretSigns';
import Seo from '@/components/Seo';
import { langPaths, langProps, useLang, useT } from '@/lib/i18n';
import { SIGNS_ON } from '@/lib/signs';
import styles from '@/styles/play.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Play() {
  const lang = useLang();
  const { play: t } = useT();
  return (
    <div className={`page ${styles.play}`}>
      <Seo page='play' />
      <h1>
        <span className='topic'>{t.topic} </span>
        {t.title}
      </h1>
      <p className='lead'>{t.lead}</p>
      <Doodle />
      {SIGNS_ON && <SecretSigns />}
      <div className={styles.end}>
        <h2>{t.end}</h2>
        <Link href={`/${lang}/contact`} className='button'>
          {t.cta}
        </Link>
      </div>
    </div>
  );
}

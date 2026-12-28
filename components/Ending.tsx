import Image from 'next/image';
import Link from 'next/link';
import styles from './Ending.module.css';
import type { Feeling } from '@/lib/feelings';
import { useLang, useT } from '@/lib/i18n';

/** The end of the home page's story: the last bubble is empty and belongs to the visitor. It remembers the chosen feeling. */
export default function Ending({ choice }: { choice: Feeling | null }) {
  const lang = useLang();
  const { ending: t, feelings, contact, booking, home, about, faq } = useT();
  const word = choice && choice !== 'unsure' ? feelings.words[choice] : null;
  return (
    <section className={styles.section} aria-labelledby='ending'>
      <p className={styles.line}>{word ? t.chose.replace('{word}', word) : t.empty}</p>
      <h2 id='ending' className={styles.title}>
        {contact.title}
      </h2>
      <p>{booking.soft}</p>
      <Link href={`/${lang}/contact`} className={`button ${styles.cta}`}>
        {home.cta}
      </Link>
      <p className={styles.sign}>
        <Image src='/images/myProfile.jpg' alt={about.photoAlt} width={408} height={428} sizes='5rem' />
        <span>{t.sign}</span>
      </p>
      <Link href={`/${lang}/process#faq`} className={styles.more}>
        {faq.more}
      </Link>
    </section>
  );
}

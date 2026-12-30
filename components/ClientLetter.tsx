import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './ClientLetter.module.css';
import { useLang, useT } from '@/lib/i18n';

/**
 * A short letter from Julia to the visitor, with her photo clipped to the paper.
 * A few words get a stroke of yellow, painted once when the letter is read.
 */
export default function ClientLetter() {
  const lang = useLang();
  const { letter: t, about } = useT();
  const stroke = useRef<HTMLSpanElement>(null);
  const [read, setRead] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        watcher.disconnect();
        setRead(true);
      },
      { rootMargin: '0px 0px -35% 0px' },
    );
    watcher.observe(stroke.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-labelledby='letter'>
      <div className={styles.paper}>
        <div className={styles.photo}>
          <Image src='/images/myProfile.jpg' alt={about.photoAlt} width={408} height={428} sizes='(min-width: 800px) 17rem, 10rem' />
        </div>
        <div className={styles.words}>
          <h2 id='letter'>{t.hello}</h2>
          <p className={styles.first}>{t.first}</p>
          <p>
            {t.hard}{' '}
            <span ref={stroke} className={styles.stroke} data-read={read || undefined}>
              {t.stroke}
            </span>
          </p>
          <p>{t.comfort}</p>
          <p>{t.ask}</p>
          <ul className={styles.questions}>
            {t.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
          <p>{t.start}</p>
          <p>{t.wish}</p>
          <p>{t.need}</p>
          <p className={styles.result}>{t.result}</p>
          <p className={styles.name}>
            {t.name}
            <small>{t.role}</small>
          </p>
          <Link href={`/${lang}/contact`} className={styles.reply}>
            {t.reply}
          </Link>
        </div>
      </div>
    </section>
  );
}

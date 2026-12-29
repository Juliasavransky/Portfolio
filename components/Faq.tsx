import Link from 'next/link';
import styles from './Faq.module.css';
import { useLang, useT } from '@/lib/i18n';
import { BOOKING_URL } from '@/lib/site';

export default function Faq({ drafts }: { drafts: boolean }) {
  const lang = useLang();
  const { faq, common } = useT();
  const items = faq.items.filter((item) => drafts || !item.missing);

  return (
    <section className={styles.section} aria-labelledby='faq'>
      <div className={styles.intro}>
        <h2 id='faq' className={styles.title}>
          {faq.title}
        </h2>
        <p>
          {faq.more}{' '}
          <Link href={`/${lang}/contact`} className={styles.link}>
            {faq.moreLink}
          </Link>
        </p>
      </div>
      <div>
        {items.map((item) => (
          <details key={item.q} name='faq' className={styles.item}>
            <summary className={styles.question}>
              <span>
                {item.q}{' '}
                {item.missing && <span className={styles.draft}>{common.draft}</span>}
              </span>
              <span className={styles.mark} aria-hidden='true' />
            </summary>
            <div className={styles.answer}>
              {item.a.split('\n').map((part) => (
                <p key={part}>{part}</p>
              ))}
              {'book' in item && (
                <p>
                  {BOOKING_URL ? (
                    <a href={BOOKING_URL} target='_blank' rel='noopener noreferrer' className={styles.link}>
                      {item.book}
                      <span className='srOnly'> {common.newTab}</span>
                    </a>
                  ) : (
                    <Link href={`/${lang}/contact`} className={styles.link}>
                      {item.book}
                    </Link>
                  )}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

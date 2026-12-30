import Link from 'next/link';
import styles from './Faq.module.css';
import { useLang, useT } from '@/lib/i18n';
import { BOOKING_URL } from '@/lib/site';

type Props = {
  drafts: boolean;
  /** The questions are the whole page, so their title is the main heading. */
  page?: boolean;
  /** Only the questions marked "short" in i18n, and a link to the page with all of them. */
  short?: boolean;
};

export default function Faq({ drafts, page = false, short = false }: Props) {
  const Title = page ? 'h1' : 'h2';
  const lang = useLang();
  const { faq, common } = useT();
  const items = faq.items.filter((item) => (drafts || !item.missing) && (!short || 'short' in item));

  return (
    <section className={styles.section} data-ends='purple' aria-labelledby='faq'>
      <div className={styles.intro}>
        <Title id='faq' className={styles.title}>
          {page && <span className='topic'>{faq.topic} </span>}
          {faq.title}
        </Title>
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
        {short && (
          <p className={styles.all}>
            <Link href={`/${lang}/faq`} className='button'>
              {faq.all}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

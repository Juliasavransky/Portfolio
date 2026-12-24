import styles from './BookingCalendar.module.css';
import { useLang, useT } from '@/lib/i18n';
import { BOOKING_EMBED_URL, BOOKING_URL } from '@/lib/site';

/**
 * Julia's Google Calendar booking page inside the site.
 * The frame can't grow with its content, so the heights in the CSS were measured on Julia's page.
 */
export default function BookingCalendar({ intro }: { intro: string }) {
  const lang = useLang();
  const { booking: t, common } = useT();
  if (!BOOKING_URL || !BOOKING_EMBED_URL) return null;

  return (
    <section className={styles.section} aria-labelledby='booking-title'>
      <h2 id='booking-title'>{t.title}</h2>
      <p className='lead'>{intro}</p>
      <p>{t.note}</p>
      <div className={styles.box}>
        <div className={styles.bar} aria-hidden='true'>
          <span />
          <span />
          <span />
          <span />
        </div>
        <iframe src={`${BOOKING_EMBED_URL}&hl=${lang}`} title={t.frame} loading='lazy' className={styles.frame} />
      </div>
      <p>
        {t.fallback}{' '}
        <a href={BOOKING_URL} target='_blank' rel='noopener noreferrer'>
          {t.open}
          <span className='srOnly'> {common.newTab}</span>
        </a>
      </p>
    </section>
  );
}

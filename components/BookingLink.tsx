import styles from './BookingLink.module.css';
import { useT } from '@/lib/i18n';
import { BOOKING_URL } from '@/lib/site';

/** Books the first call in Julia's calendar. Hidden until there is a link. */
export default function BookingLink() {
  const { booking: t, common } = useT();
  if (!BOOKING_URL) return null;

  return (
    <div className={styles.booking}>
      <h2>{t.title}</h2>
      <p>{t.note}</p>
      <a href={BOOKING_URL} target='_blank' rel='noopener noreferrer' className='button'>
        {t.cta}
        <span className='srOnly'> {common.newTab}</span>
      </a>
    </div>
  );
}

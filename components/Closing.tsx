import Link from 'next/link';
import styles from './Closing.module.css';
import { useLang, useT } from '@/lib/i18n';

/** The last word of a page: one large question that leads to the contact page. */
export default function Closing() {
  const lang = useLang();
  const { contact, booking } = useT();
  return (
    <p className={styles.closing}>
      <Link href={`/${lang}/contact`}>
        <span>{contact.title}</span> <small>{booking.soft}</small>
      </Link>
    </p>
  );
}

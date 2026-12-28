import Link from 'next/link';
import styles from './Try.module.css';
import { useLang, useT } from '@/lib/i18n';

/** The two ways forward from the hero. */
export default function Actions() {
  const lang = useLang();
  const { home } = useT();
  return (
    <div className={styles.actions}>
      <Link href={`/${lang}/contact`} className='pressable'>
        {home.cta}
      </Link>
      <Link href={`/${lang}/projects`} className='pressable'>
        {home.work}
      </Link>
    </div>
  );
}

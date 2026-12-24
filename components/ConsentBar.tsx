import Link from 'next/link';
import styles from './ConsentBar.module.css';
import { GA_ID, agree, decline, useConsent } from '@/lib/consent';
import { useLang, useT } from '@/lib/i18n';

export default function ConsentBar() {
  const lang = useLang();
  const { consent: t, footer } = useT();
  const consent = useConsent();
  if (!GA_ID || consent !== 'ask') return null;
  return (
    <section id='consent' tabIndex={-1} className={styles.bar} aria-label={t.label}>
      <p>
        {t.text} <Link href={`/${lang}/privacy`}>{footer.privacy}</Link>
      </p>
      <div className={styles.answers}>
        <button type='button' onClick={agree}>
          {t.yes}
        </button>
        <button type='button' onClick={decline}>
          {t.no}
        </button>
      </div>
    </section>
  );
}

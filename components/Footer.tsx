import Link from 'next/link';
import styles from './Footer.module.css';
import PlayAgain from './PlayAgain';
import Logo from './Logo';
import { GA_ID, askAgain } from '@/lib/consent';
import { PAGES, useLang, useT } from '@/lib/i18n';
import { SOCIAL, whatsappUrl } from '@/lib/site';

const INFO = ['accessibility', 'privacy', 'terms'] as const;

export default function Footer() {
  const lang = useLang();
  const { nav, footer: t, common } = useT();

  const openConsent = () => {
    askAgain();
    // The question appears with the next paint.
    requestAnimationFrame(() => document.getElementById('consent')?.focus());
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <Link href={`/${lang}/home`} className={styles.home} aria-label={`Web Witch, ${nav.home}`}>
          <Logo className={styles.logo} />
        </Link>
        <p>{t.line}</p>
      </div>
      <nav aria-labelledby='footer-site'>
        <h2 id='footer-site'>{t.site}</h2>
        <ul>
          {PAGES.map((page) => (
            <li key={page}>
              <Link href={`/${lang}/${page}`}>{nav[page]}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2>{t.talk}</h2>
        <ul>
          <li>
            <a href={whatsappUrl(common.whatsappText)} target='_blank' rel='noopener noreferrer'>
              WhatsApp<span className='srOnly'> {common.newTab}</span>
            </a>
          </li>
          {SOCIAL.map(({ name, url }) => (
            <li key={name}>
              <a href={url} target='_blank' rel='noopener noreferrer'>
                {name}
                <span className='srOnly'> {common.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <nav aria-labelledby='footer-info'>
        <h2 id='footer-info'>{t.info}</h2>
        <ul>
          {INFO.map((page) => (
            <li key={page}>
              <Link href={`/${lang}/${page}`}>{t[page]}</Link>
            </li>
          ))}
          {GA_ID && (
            <li>
              <button type='button' onClick={openConsent}>
                {t.consent}
              </button>
            </li>
          )}
        </ul>
      </nav>
      <p className={styles.rights}>
        <span dir='ltr'>© Julia Savransky-Perl</span>
      </p>
      <PlayAgain />
    </footer>
  );
}

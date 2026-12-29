import Link from 'next/link';
import { useRouter } from 'next/router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import ConsentBar from './ConsentBar';
import CrystalSlots from './CrystalSlots';
import Dots from './Dots';
import FloatingTools from './FloatingTools';
import Footer from './Footer';
import NavLogo from './NavLogo';
import styles from './Layout.module.css';
import { PAGES, useLang, useT } from '@/lib/i18n';

export default function Layout({ children }: { children: ReactNode }) {
  const lang = useLang();
  const { nav } = useT();
  const path = useRouter().asPath.split(/[?#]/)[0];
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const other = lang === 'he' ? 'en' : 'he';
  const otherHref = path.startsWith(`/${lang}/`) ? path.replace(`/${lang}/`, `/${other}/`) : `/${other}/home`;

  return (
    <>
      <a href='#main' className={styles.skip}>
        {nav.skip}
      </a>
      <ConsentBar />
      <header className={styles.header}>
        <NavLogo />
        <button
          ref={button}
          type='button'
          className={styles.toggle}
          aria-expanded={open}
          aria-controls='menu'
          onClick={() => setOpen(!open)}
        >
          {open ? nav.close : nav.menu}
        </button>
        <nav id='menu' aria-label={nav.label} data-open={open} className={styles.nav}>
          {PAGES.map((page) => {
            const href = `/${lang}/${page}`;
            return (
              <Link key={page} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>
                {nav[page]}
              </Link>
            );
          })}
          {/* A full load, so the server sets lang and dir on <html>. */}
          <a href={otherHref} hrefLang={other} lang={other}>
            {nav.otherLang}
          </a>
        </nav>
        <CrystalSlots />
      </header>
      <main id='main' tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <Dots color='purple' up className={styles.toFooter} />
      <Footer />
      <FloatingTools />
    </>
  );
}

import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import FloatingTool from './FloatingTool';
import styles from './FloatingTools.module.css';
import { AccessibilityIcon, ArrowUpIcon, ShareIcon, WhatsAppIcon } from './Icons';
import { MAX_TEXT_SIZE, OPTIONS, hasOption, resetSettings, setTextSize, toggleOption, useOptions, useTextSize } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';
import { canRead, pauseReading, resumeReading, startReading, stopReading } from '@/lib/readAloud';
import { whatsappUrl } from '@/lib/site';
import { resetToolbox, switchSide, useToolbox } from '@/lib/toolbox';

/** A smaller move than this is not a change of direction. */
const TURN = 8;

/** The controls that follow the visitor: share, back to top, the accessibility menu and WhatsApp. */
export default function FloatingTools() {
  const lang = useLang();
  const { tools: t, common } = useT();
  const { events } = useRouter();
  const options = useOptions();
  const textSize = useTextSize();
  const { otherSide } = useToolbox();
  const [scrolled, setScrolled] = useState(false);
  /** Scrolling down, so on a phone the buttons make room for the words. */
  const [away, setAway] = useState(false);
  const [reading, setReading] = useState<'off' | 'on' | 'paused'>('off');
  const [noVoice, setNoVoice] = useState(false);
  const [copied, setCopied] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const guide = useRef<HTMLDivElement>(null);
  const selection = useRef('');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      setScrolled(now > window.innerHeight * 0.6);
      if (Math.abs(now - last) < TURN) return;
      setAway(now > last);
      last = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onLeave = () => {
      stopReading();
      setReading('off');
      menu.current?.close();
    };
    events.on('routeChangeStart', onLeave);
    window.addEventListener('pagehide', stopReading);
    return () => {
      events.off('routeChangeStart', onLeave);
      window.removeEventListener('pagehide', stopReading);
      stopReading();
    };
  }, [events]);

  const showGuide = options.includes('guide');
  useEffect(() => {
    if (!showGuide) return;
    const onMove = (e: PointerEvent) => guide.current?.style.setProperty('--y', `${e.clientY}px`);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, [showGuide]);

  const openMenu = () => {
    selection.current = window.getSelection()?.toString().trim() ?? '';
    menu.current?.showModal();
  };

  const toTop = () => {
    const still = hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  const share = async () => {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // The visitor closed the share window.
    }
  };

  const read = () => {
    if (!canRead(lang)) {
      setNoVoice(true);
      return;
    }
    menu.current?.close();
    setReading('on');
    startReading(selection.current, () => setReading('off'));
  };
  const pause = () => {
    if (reading === 'on') pauseReading();
    else resumeReading();
    setReading(reading === 'on' ? 'paused' : 'on');
  };
  const stop = () => {
    stopReading();
    setReading('off');
  };

  return (
    <>
      {showGuide && <div ref={guide} className={styles.guide} aria-hidden='true' />}

      <aside data-other-side={otherSide} data-away={away} aria-label={t.label}>
        <div className={styles.second}>
          <FloatingTool id='share' name={t.share} hidden={!scrolled}>
            <button type='button' className={styles.tool} onClick={share} aria-label={t.share}>
              <ShareIcon />
            </button>
            <span role='status' className={styles.copied}>
              {copied && t.copied}
            </span>
          </FloatingTool>
          <FloatingTool id='top' name={t.top} hidden={!scrolled}>
            <button type='button' className={styles.tool} onClick={toTop} aria-label={t.top}>
              <ArrowUpIcon />
            </button>
          </FloatingTool>
        </div>
        <div className={styles.first}>
          <FloatingTool id='menu' name={t.menu}>
            <button type='button' className={styles.tool} onClick={openMenu} aria-haspopup='dialog' aria-label={t.menu}>
              <AccessibilityIcon />
            </button>
          </FloatingTool>
          <FloatingTool id='whatsapp' name={common.whatsapp}>
            <a className={styles.tool} href={whatsappUrl(common.whatsappText)} target='_blank' rel='noopener noreferrer'>
              <WhatsAppIcon />
              <span className='srOnly'>
                {common.whatsapp} {common.newTab}
              </span>
            </a>
          </FloatingTool>
        </div>
      </aside>

      {reading !== 'off' && (
        <div className={styles.player} data-player role='group' aria-label={t.read}>
          <button type='button' onClick={pause}>
            {reading === 'on' ? t.pause : t.resume}
          </button>
          <button type='button' onClick={stop}>
            {t.stop}
          </button>
        </div>
      )}

      <dialog
        ref={menu}
        className={styles.menu}
        aria-labelledby='a11y-title'
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className={styles.inside}>
          <div className={styles.top}>
            <h2 id='a11y-title'>{t.menu}</h2>
            <button type='button' className={styles.close} onClick={() => menu.current?.close()}>
              {t.close}
            </button>
          </div>

          <button type='button' className={styles.read} onClick={read}>
            {t.read}
          </button>
          <p className={styles.note} role='status'>
            {noVoice ? t.noVoice : t.readNote}
          </p>

          <div className={styles.size} role='group' aria-labelledby='a11y-size'>
            <span id='a11y-size'>{t.textSize}</span>
            <button type='button' aria-label={t.smaller} aria-disabled={textSize === 0} onClick={() => setTextSize(textSize - 1)}>
              −
            </button>
            <output>{t.sizes[textSize]}</output>
            <button
              type='button'
              aria-label={t.larger}
              aria-disabled={textSize === MAX_TEXT_SIZE}
              onClick={() => setTextSize(textSize + 1)}
            >
              +
            </button>
          </div>

          <ul className={styles.options}>
            {OPTIONS.map((option) => (
              <li key={option}>
                <button type='button' aria-pressed={options.includes(option)} onClick={() => toggleOption(option)}>
                  {t.options[option]}
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.moving} role='group' aria-labelledby='a11y-buttons'>
            <h3 id='a11y-buttons'>{t.buttons}</h3>
            <p className={styles.note}>{t.buttonsNote}</p>
            <button type='button' onClick={switchSide}>
              {t.otherSide}
            </button>
            <button type='button' onClick={resetToolbox}>
              {t.restoreButtons}
            </button>
          </div>

          <div className={styles.bottom}>
            <button
              type='button'
              onClick={() => {
                resetSettings();
                resetToolbox();
              }}
            >
              {t.reset}
            </button>
            <Link href={`/${lang}/accessibility`} onClick={() => menu.current?.close()}>
              {t.statement}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

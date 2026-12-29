import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import styles from './GiftBox.module.css';
import HutGift, { goToLetter } from './HutGift';
import { CRYSTALS, CRYSTALS_ON, isCalm, TRIAL, tryAll, useCollected } from '@/lib/crystals';
import { useT } from '@/lib/i18n';
import { myCoupon } from '@/lib/myCoupon';

/** The gift opens as a window on phones, where a longer page would push the form away, and in place on wider screens. */
const SMALL = '(max-width: 799px)';

/** On the contact page, only for a visitor who collected all three crystals. */
export default function GiftBox() {
  const { crystals: t } = useT();
  const collected = useCollected();
  const coupon = myCoupon.useValue();
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  /** For Julia, to compare on a phone: ?gift=popup or ?gift=page. In a trial version these links also bring the crystals. */
  const { gift: way } = useRouter().query;
  useEffect(() => {
    if (TRIAL && way) tryAll();
  }, [way]);
  const section = useRef<HTMLElement>(null);
  if (!CRYSTALS_ON || collected.length < CRYSTALS.length) return null;

  const toggle = () => {
    if (way === 'popup' || (way !== 'page' && matchMedia(SMALL).matches)) {
      setPopup(true);
      dialog.current!.showModal();
      return;
    }
    setOpen(!open);
    if (!open) section.current!.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' });
  };

  // With a code the way out of the window leads straight to the letter, where the code already is.
  const onClose = () => {
    setPopup(false);
    if (myCoupon.get()?.scratched) goToLetter();
  };

  const known = coupon?.scratched;
  return (
    <section ref={section} id='gift' className={styles.gift} aria-labelledby='gift-title'>
      <div className={styles.top}>
        {/* The button beside it does the same, so the picture is only for the mouse and the finger. */}
        <div className={styles.box} data-open={open || popup} onClick={toggle}>
          <svg viewBox='0 0 120 124' aria-hidden='true'>
            <path className={styles.light} d='M28 60 6 4h108L92 60z' />
            <path d='M16 54h88v60a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z' fill='#4b116f' />
            <path d='M16 54h88v10H16z' fill='#1d1d1d' opacity='0.35' />
            <path d='M51 54h18v64H51z' fill='#fff' />
            <g className={styles.lid}>
              <path d='M60 32C50 8 26 10 30 22c2 7 18 10 30 10zM60 32c10-24 34-22 30-10-2 7-18 10-30 10z' fill='none' stroke='#fff' strokeWidth='7' />
              <path d='M12 32h96a4 4 0 0 1 4 4v18H8V36a4 4 0 0 1 4-4z' fill='#4b116f' />
              <path d='M50 32h20v22H50z' fill='#fff' />
            </g>
          </svg>
        </div>
        <div>
          <h2 id='gift-title'>{t.giftTitle}</h2>
          {known ? (
            <p>
              {t.code}: <strong dir='ltr'>{coupon.code}</strong>
            </p>
          ) : (
            <p>{t.giftText}</p>
          )}
          <button type='button' className={styles.toggle} aria-expanded={open} aria-controls='gift-inside' onClick={toggle}>
            {open ? t.wrap : known ? t.seeAgain : t.unwrap}
          </button>
        </div>
      </div>
      <div id='gift-inside' className={styles.inside} data-open={open}>
        {open && <HutGift />}
      </div>
      <dialog
        ref={dialog}
        className={styles.popup}
        aria-labelledby='gift-title'
        onClose={onClose}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        {popup && (
          <div>
            <button type='button' className={styles.close} aria-label={t.wrap} onClick={() => dialog.current!.close()}>
              <svg viewBox='0 0 12 12' aria-hidden='true'>
                <path d='M2 2l8 8M10 2l-8 8' />
              </svg>
            </button>
            <HutGift onWrite={() => dialog.current!.close()} />
          </div>
        )}
      </dialog>
    </section>
  );
}

import { useRef, useState } from 'react';
import Crystal from './Crystal';
import styles from './GiftBox.module.css';
import HutGift, { goToLetter } from './HutGift';
import { collect, type CrystalName, CRYSTALS, isCalm, useCollected } from '@/lib/crystals';
import { useT } from '@/lib/i18n';
import { COUPON_CODE, myCoupon } from '@/lib/myCoupon';

/** The gift opens as a window on phones, where a longer page would push the form away, and in place on wider screens. */
const SMALL = '(max-width: 799px)';

/** On the contact page, for everyone. Whoever misses crystals can collect them right here, and then it becomes the gift. */
export default function GiftBox() {
  const { crystals: t } = useT();
  const collected = useCollected();
  const coupon = myCoupon.useValue();
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const section = useRef<HTMLElement>(null);

  if (collected.length < CRYSTALS.length) {
    return (
      <section ref={section} id='gift' tabIndex={-1} className={styles.missing} aria-labelledby='gift-title'>
        <h2 id='gift-title'>{t.missing[CRYSTALS.length - collected.length - 1]}</h2>
        <div>
          {/* A collected crystal leaves its place empty, so the next one does not move under the mouse. */}
          {CRYSTALS.map((name) =>
            collected.includes(name) ? (
              <span key={name} />
            ) : (
              <Loose key={name} name={name} onTake={() => section.current!.focus({ preventScroll: true })} />
            ),
          )}
        </div>
      </section>
    );
  }

  const toggle = () => {
    if (matchMedia(SMALL).matches) {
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
    <section ref={section} id='gift' tabIndex={-1} className={styles.gift} aria-labelledby='gift-title'>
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
              {t.code}: <strong dir='ltr'>{COUPON_CODE}</strong>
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

/** A crystal that flies to its slot from the banner, under the mouse or after a tap. */
function Loose({ name, onTake }: { name: CrystalName; onTake: () => void }) {
  const { crystals: t } = useT();
  const [leaving, setLeaving] = useState(false);
  const take = (button: HTMLButtonElement) => {
    if (leaving) return;
    setLeaving(true);
    // The button is about to go, so the focus moves to the banner.
    if (document.activeElement === button) onTake();
    collect(name, button.querySelector('svg')!);
  };
  return (
    <button
      type='button'
      aria-disabled={leaving}
      aria-label={`${t.names[name]}. ${t.collect}`}
      onPointerEnter={(event) => event.pointerType === 'mouse' && take(event.currentTarget)}
      onClick={(event) => take(event.currentTarget)}
    >
      <Crystal name={name} />
    </button>
  );
}

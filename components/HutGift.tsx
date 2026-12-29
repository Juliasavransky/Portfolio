import { useEffect, useRef, useState } from 'react';
import Hut from './Hut';
import styles from './HutGift.module.css';
import ScratchCard from './ScratchCard';
import { isCalm } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';
import { COUPON_CODE, myCoupon, startCoupon } from '@/lib/myCoupon';
import { EMAIL } from '@/lib/site';

/** To the contact form. ContactForm has written the code into the letter by then. */
export function goToLetter() {
  const letter = document.getElementById('letter');
  letter?.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' });
  letter?.querySelector('textarea')?.focus({ preventScroll: true });
}

/** What is inside the gift on the contact page: the hut opens, and there is a coupon in it. */
export default function HutGift({ onWrite = goToLetter }: { onWrite?: () => void }) {
  return (
    <div className={styles.gift}>
      <Hut awake playful className={styles.hut} />
      <div>
        <Gift onWrite={onWrite} />
      </div>
    </div>
  );
}

function Gift({ onWrite }: { onWrite: () => void }) {
  const lang = useLang();
  const { crystals: t } = useT();
  const coupon = myCoupon.useValue();
  const [copied, setCopied] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  useEffect(startCoupon, []);
  if (!coupon) return null;

  const { scratched = false } = coupon;
  const uncover = () => myCoupon.set({ ...coupon, scratched: true });

  const until = new Date(`${coupon.until}T12:00:00Z`).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(
    t.mailBody.replace('{code}', COUPON_CODE),
  )}`;
  return (
    <>
      <p className='lead'>{scratched ? t.gift : t.sealed}</p>
      <div ref={card} tabIndex={-1} className={styles.ticket}>
        <ScratchCard label={t.scratch} covered={!scratched} onReveal={uncover}>
          <div className={styles.coupon}>
            <p>
              {t.code}
              <strong dir='ltr'>{COUPON_CODE}</strong>
              {t.until.replace('{date}', until)}
            </p>
            <span>10%</span>
          </div>
        </ScratchCard>
      </div>
      {!scratched && (
        <p className={styles.actions}>
          <button
            type='button'
            className={styles.copy}
            onClick={() => {
              uncover();
              // This button is gone now, so the focus moves to what it showed.
              card.current?.focus({ preventScroll: true });
            }}
          >
            {t.reveal}
          </button>
        </p>
      )}
      {scratched && (
        <>
          <p className={styles.actions}>
            <button type='button' className='button' onClick={onWrite}>
              {t.write}
            </button>
            <button
              type='button'
              className={styles.copy}
              onClick={() =>
                navigator.clipboard.writeText(COUPON_CODE).then(
                  () => setCopied(true),
                  () => setCopied(false),
                )
              }
            >
              {copied ? t.copied : t.copy}
            </button>
          </p>
          <p>
            {t.address}{' '}
            <a href={mail} dir='ltr'>
              {EMAIL}
            </a>
          </p>
        </>
      )}
      <p role='status' className='srOnly'>
        {scratched && (copied ? t.copied : `${t.code}: ${COUPON_CODE}`)}
      </p>
      <h3>{t.termsTitle}</h3>
      <ul className='list'>
        {t.terms.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </>
  );
}

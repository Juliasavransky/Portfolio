import { useEffect, useRef, useState } from 'react';
import Hut from './Hut';
import styles from './HutGift.module.css';
import ScratchCard from './ScratchCard';
import { isCalm } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';
import { myCoupon } from '@/lib/myCoupon';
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
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const asking = useRef(false);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (failed || asking.current || myCoupon.get()) return;
    asking.current = true;
    fetch('/api/coupon', { method: 'POST' })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        myCoupon.set(await res.json());
      })
      .catch(() => setFailed(true))
      .finally(() => {
        asking.current = false;
      });
  }, [failed]);

  if (!coupon) {
    return failed ? (
      <div role='alert'>
        <p className='lead'>{t.failed}</p>
        <button type='button' className='button' onClick={() => setFailed(false)}>
          {t.retry}
        </button>
      </div>
    ) : (
      <p className='lead' role='status'>
        {t.waiting}
      </p>
    );
  }

  const { scratched = false } = coupon;
  const isTest = coupon.code.startsWith('TEST');
  const cover = (scratched: boolean) => {
    setCopied(false);
    myCoupon.set({ ...coupon, scratched });
  };

  const until = new Date(`${coupon.until}T12:00:00Z`).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(
    t.mailBody.replace('{code}', coupon.code),
  )}`;
  return (
    <>
      <p className='lead'>{scratched ? t.gift : t.sealed}</p>
      <div ref={card} tabIndex={-1} className={styles.ticket}>
        <ScratchCard label={t.scratch} covered={!scratched} onReveal={() => cover(true)}>
          <div className={styles.coupon}>
            <p>
              {t.code}
              <strong dir='ltr'>{coupon.code}</strong>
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
              cover(true);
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
          {isTest && (
            <p className={styles.test}>
              {t.test}{' '}
              <button type='button' onClick={() => cover(false)}>
                {t.coverAgain}
              </button>
            </p>
          )}
          <p className={styles.actions}>
            <button type='button' className='button' onClick={onWrite}>
              {t.write}
            </button>
            <button
              type='button'
              className={styles.copy}
              onClick={() =>
                navigator.clipboard.writeText(coupon.code).then(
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
        {scratched && (copied ? t.copied : `${t.code}: ${coupon.code}`)}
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

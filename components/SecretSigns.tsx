import { useEffect, useRef, useState } from 'react';
import Hut from './Hut';
import ScratchCard from './ScratchCard';
import styles from './SecretSigns.module.css';
import SignPicture, { type SignName } from './SignPicture';
import type { Coupon } from '@/lib/coupon';
import { useLang, useT } from '@/lib/i18n';
import { findSign, foundSigns, SIGNS, type Sign, useCollected } from '@/lib/signs';
import { EMAIL } from '@/lib/site';
import { stored } from '@/lib/stored';

/** The visitor keeps one code, also after coming back. */
const myCoupon = stored<(Coupon & { scratched?: boolean }) | null>('ww-coupon', null);

const CHOICES: SignName[] = ['moon', 'star', 'wave', 'bolt', 'heart', 'spiral'];
const isSign = (name: SignName): name is Sign => (SIGNS as readonly string[]).includes(name);

/** Brings the open hut into sight, and the focus with it. */
export function goToHut() {
  const title = document.getElementById('signs-title');
  title?.focus({ preventScroll: true });
  title?.closest('section')?.scrollIntoView({ block: 'center' });
}

/** Three places for the signs: full when a sign was drawn, an outline to copy when it was only collected. */
export function SignSlots({ className }: { className?: string }) {
  const drawn = foundSigns.useValue().length;
  const signs = useCollected();
  return (
    <span className={`${styles.slots} ${className ?? ''}`} aria-hidden='true'>
      {SIGNS.map((_, i) => (
        <span key={`${signs[i] ?? i} ${i < drawn}`} data-found={i < drawn} data-collected={i < signs.length}>
          {signs[i] ? <SignPicture sign={signs[i]} /> : '?'}
        </span>
      ))}
    </span>
  );
}

/** The locked hut under the drawing paper. Three signs open it, and inside there is a coupon. */
export default function SecretSigns() {
  const { signs: t } = useT();
  const found = foundSigns.useValue();
  const collected = useCollected().length;
  const open = found.length === SIGNS.length;
  const [message, setMessage] = useState('');

  const pick = (name: SignName) => {
    if (!isSign(name)) return setMessage(t.wrong.replace('{name}', t.names[name]));
    const isNew = findSign(name);
    const count = foundSigns.get().length;
    setMessage((isNew ? t.found : t.again).replace('{name}', t.names[name]).replace('{n}', String(count)));
    // The buttons are gone once the hut is open, so the focus moves to it.
    if (count === SIGNS.length) requestAnimationFrame(goToHut);
  };

  return (
    <section className={styles.signs} aria-labelledby='signs-title'>
      <Hut awake={open} playful className={styles.hut} />
      <div>
        <h2 id='signs-title' tabIndex={-1}>
          {open ? t.open : t.locked}
        </h2>
        {open ? (
          <Gift />
        ) : (
          <>
            <p className='lead'>{t.lead}</p>
            <p className={styles.count}>
              <SignSlots />
              {t.count.replace('{c}', String(collected)).replace('{n}', String(found.length))}
            </p>
            <details className={styles.pick}>
              <summary>{t.pick}</summary>
              <div role='group' aria-label={t.pick}>
                {CHOICES.map((name) => (
                  <button
                    key={name}
                    type='button'
                    aria-pressed={isSign(name) && found.includes(name)}
                    onClick={() => pick(name)}
                  >
                    <SignPicture sign={name} />
                    {t.names[name]}
                  </button>
                ))}
              </div>
              <p role='status'>{message}</p>
            </details>
          </>
        )}
      </div>
    </section>
  );
}

function Gift() {
  const lang = useLang();
  const { signs: t } = useT();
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
    <div className={styles.gift}>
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
            <a href={mail} className='button'>
              {t.mail}
            </a>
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
            <a href={`mailto:${EMAIL}`} dir='ltr'>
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
    </div>
  );
}

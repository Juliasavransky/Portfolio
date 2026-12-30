import { flushSync } from 'react-dom';
import Link from 'next/link';
import { type FormEvent, type InputHTMLAttributes, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import styles from './ContactForm.module.css';
import { PlaneIcon } from './Icons';
import { hasOption } from '@/lib/a11y';
import { useLang, useT } from '@/lib/i18n';
import { COUPON_CODE, myCoupon } from '@/lib/myCoupon';
import { flyLetter } from '@/lib/paperPlane';
import { BOOKING_URL, whatsappUrl } from '@/lib/site';

type Status = 'idle' | 'sending' | 'flying' | 'sent' | 'error';
type Field = HTMLInputElement | HTMLTextAreaElement;

const noChange = () => () => {};
/** Today's date. Empty in the static page, which was built on another day. */
const useToday = (lang: string) =>
  useSyncExternalStore(
    noChange,
    () => new Date().toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    () => '',
  );

/** The contact form as a letter. Once it is sent, it folds into a paper plane and flies away. */
export default function ContactForm() {
  const lang = useLang();
  const { contact: t, booking, common, footer, crystals } = useT();
  const coupon = myCoupon.useValue();
  const code = coupon?.scratched && !coupon.sent ? COUPON_CODE : '';
  const [status, setStatus] = useState<Status>('idle');

  const today = useToday(lang);
  const letter = useRef<HTMLDivElement>(null);
  const thanks = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // A scratched coupon is written into the letter by itself, until it was sent once.
  useEffect(() => {
    const message = letter.current?.querySelector('textarea');
    if (!code || !message || message.value.includes(code)) return;
    const line = crystals.letter.replace('{code}', code);
    message.value = message.value.trim() ? `${message.value.trimEnd()}\n\n${line}` : `${line}\n\n`;
  }, [code, crystals]);

  const check = (field: Field) => {
    if (field.validity.valid && field.value.trim()) return '';
    return field.validity.typeMismatch ? t.badEmail : t.required;
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const wrong = [...form.querySelectorAll<Field>('[required]')].filter(check);
    setErrors(Object.fromEntries(wrong.map((field) => [field.name, check(field)])));
    if (wrong.length) {
      wrong[0].focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch {
      setStatus('error');
      return;
    }
    const still = hasOption('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still && letter.current) {
      const flight = flyLetter(letter.current, lang === 'he' ? -1 : 1);
      setStatus('flying');
      await flight;
    }
    if (code && new FormData(form).get('message')?.toString().includes(code)) myCoupon.set({ ...coupon!, sent: true });
    form.reset();
    setStatus('sent');
    thanks.current?.focus({ preventScroll: true });
  };

  const writeAgain = () => {
    flushSync(() => setStatus('idle'));
    letter.current?.querySelector('textarea')?.focus();
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={submit}
      onInput={(e) => {
        const field = e.target as Field;
        // A message that is no longer true disappears while typing.
        if (errors[field.name]) setErrors({ ...errors, [field.name]: check(field) });
      }}
    >
      <div ref={letter} id='letter' className={styles.letter} data-status={status}>
        <div className={styles.head}>
          <p>
            <span data-ink>{t.to}</span>
            <span data-ink>{today}</span>
          </p>
          <figure className={styles.stamp}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/images/logo-short.svg' alt='' width={56} height={53} data-ink />
            <figcaption>{t.stamp}</figcaption>
          </figure>
        </div>
        <p className={styles.dear} data-ink>
          {t.dear}
        </p>
        <Input label={t.message} error={errors.message} name='message' maxLength={5000} rows={7} />
        <div className={styles.signature}>
          <Input label={t.name} error={errors.name} name='name' maxLength={100} autoComplete='name' />
          <Input label={t.email} error={errors.email} name='email' type='email' maxLength={200} autoComplete='email' dir='ltr' />
        </div>
        <input name='website' className={styles.trap} tabIndex={-1} autoComplete='off' aria-hidden='true' />
        <p className={styles.notice}>
          {t.notice} <Link href={`/${lang}/privacy`}>{footer.privacy}</Link>
        </p>
        <button type='submit' className={`button ${styles.send}`} disabled={status !== 'idle' && status !== 'error'}>
          {status === 'sending' ? t.sending : t.send}
          <PlaneIcon />
        </button>
      </div>
      <div ref={thanks} role='status' tabIndex={-1} className={styles.after}>
        {status === 'sent' && (
          <div className={styles.thanks}>
            <p className={styles.dear}>{t.sentTitle}</p>
            <p>{t.sent}</p>
            {BOOKING_URL && (
              <a href={BOOKING_URL} target='_blank' rel='noopener noreferrer' className={`button ${styles.send}`}>
                {booking.cta}
                <span className='srOnly'> {common.newTab}</span>
              </a>
            )}
            <button type='button' className={styles.again} onClick={writeAgain}>
              {t.again}
            </button>
          </div>
        )}
        {status === 'error' && (
          <p>
            <strong>{t.errorTitle}</strong> {t.errorSubtitle} <a href={whatsappUrl(common.whatsappText)}>{common.whatsapp}</a>
          </p>
        )}
      </div>
    </form>
  );
}

type InputProps = InputHTMLAttributes<Field> & { label: string; error?: string; rows?: number };

/** A labelled field with its error below. With `rows` it is a text area. */
function Input({ label, error, ...rest }: InputProps) {
  const id = useId();
  const Tag = rest.rows ? 'textarea' : 'input';
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <Tag {...rest} id={id} data-ink required aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

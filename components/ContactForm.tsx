import Link from 'next/link';
import { type FormEvent, type InputHTMLAttributes, useId, useState } from 'react';
import styles from './ContactForm.module.css';
import { useLang, useT } from '@/lib/i18n';
import { BOOKING_URL, whatsappUrl } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = HTMLInputElement | HTMLTextAreaElement;

export default function ContactForm() {
  const lang = useLang();
  const { contact: t, booking, common, footer } = useT();
  const [status, setStatus] = useState<Status>('idle');

  const [errors, setErrors] = useState<Record<string, string>>({});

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
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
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
      <Input label={t.name} error={errors.name} name='name' maxLength={100} autoComplete='name' />
      <Input label={t.email} error={errors.email} name='email' type='email' maxLength={200} autoComplete='email' dir='ltr' />
      <Input label={t.message} error={errors.message} name='message' maxLength={5000} rows={6} />
      <input name='website' className={styles.trap} tabIndex={-1} autoComplete='off' aria-hidden='true' />
      <p className={styles.notice}>
        {t.notice} <Link href={`/${lang}/privacy`}>{footer.privacy}</Link>
      </p>
      <button type='submit' className='button' disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.send}
      </button>
      <div role='status'>
        {status === 'sent' && (
          <p>
            {t.sent}{' '}
            {BOOKING_URL && (
              <a href={BOOKING_URL} target='_blank' rel='noopener noreferrer'>
                {booking.cta}
                <span className='srOnly'> {common.newTab}</span>
              </a>
            )}
          </p>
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
      <Tag {...rest} id={id} required aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

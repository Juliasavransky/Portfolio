import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import styles from './ContactForm.module.css';
import { useLang, useT } from '@/lib/i18n';
import { WHATSAPP_URL } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const lang = useLang();
  const { contact: t, common, footer } = useT();
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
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
    <form className={styles.form} onSubmit={submit}>
      <label>
        {t.name}
        <input name='name' required maxLength={100} autoComplete='name' />
      </label>
      <label>
        {t.email}
        <input name='email' type='email' required maxLength={200} autoComplete='email' dir='ltr' />
      </label>
      <label>
        {t.subject}
        <input name='subject' required maxLength={200} />
      </label>
      <label>
        {t.message}
        <textarea name='message' required maxLength={5000} rows={5} />
      </label>
      <input name='website' className={styles.trap} tabIndex={-1} autoComplete='off' aria-hidden='true' />
      <p className={styles.notice}>
        {t.notice} <Link href={`/${lang}/privacy`}>{footer.privacy}</Link>
      </p>
      <button type='submit' className='button' disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.send}
      </button>
      <div role='status'>
        {status === 'sent' && <p>{t.sent}</p>}
        {status === 'error' && (
          <p>
            <strong>{t.errorTitle}</strong> {t.errorSubtitle} <a href={WHATSAPP_URL}>{common.whatsapp}</a>
          </p>
        )}
      </div>
    </form>
  );
}

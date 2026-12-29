import Head from 'next/head';
import { type FormEvent, useState } from 'react';
import type { CouponCheck } from '@/lib/coupon';
import styles from '@/styles/couponCheck.module.css';

/** For Julia only, in Hebrew only: is the code in this mail real? Nothing links here. */
const ANSWERS: Record<CouponCheck['status'], string> = {
  good: 'הקוד אמיתי, ובתוקף עד {date}.',
  late: 'הקוד אמיתי. התוקף נגמר ב־{date}, וההחלטה שלך.',
  test: 'זה קוד ניסיון מגרסת הניסיון. הוא לא שווה הנחה.',
  unknown: 'הקוד הזה לא יצא מהבקתה. אולי נפלה טעות בהעתקה?',
};

export default function CouponCheckPage() {
  const [answer, setAnswer] = useState<{ text: string; good: boolean } | null>(null);

  const check = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get('code'));
    try {
      const res = await fetch(`/api/coupon?code=${encodeURIComponent(code)}`);
      if (!res.ok) throw new Error(String(res.status));
      const { status, until }: CouponCheck = await res.json();
      const date = until?.split('-').reverse().join('.') ?? '';
      setAnswer({ text: ANSWERS[status].replace('{date}', date), good: status === 'good' });
    } catch {
      setAnswer({ text: 'הבדיקה לא הצליחה. אפשר לנסות שוב?', good: false });
    }
  };

  return (
    <div className='page'>
      <Head>
        <title>בדיקת קופון | Web Witch</title>
        <meta name='robots' content='noindex' />
      </Head>
      <h1>הקופון הזה אמיתי?</h1>
      <form onSubmit={check} className={styles.form}>
        <label htmlFor='code'>הקוד מהמייל</label>
        <input id='code' name='code' dir='ltr' autoComplete='off' autoCapitalize='characters' spellCheck={false} required />
        <button className='button'>לבדוק?</button>
      </form>
      <p role='status' className={styles.answer} data-good={answer?.good}>
        {answer?.text}
      </p>
      <h2>מה הבדיקה לא יודעת?</h2>
      <ul className='list'>
        <li>היא לא יודעת אם כבר השתמשו בקוד. חיפוש של הקוד בתיבת המייל שלך יגלה את זה.</li>
        <li>היא לא יודעת מי מצאה אותו. כמה לקוחות יכולות להשתמש באותו קוד.</li>
      </ul>
    </div>
  );
}

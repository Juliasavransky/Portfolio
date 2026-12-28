import Link from 'next/link';
import styles from './HiddenSign.module.css';
import SignPicture from './SignPicture';
import { useLang, useT } from '@/lib/i18n';
import { type Sign, SIGNS_ON } from '@/lib/signs';

/** One secret sign, scratched quietly at the side of a page. It leads to the play page, where it can be drawn. */
export default function HiddenSign({ sign }: { sign: Sign }) {
  const lang = useLang();
  const { signs: t } = useT();
  if (!SIGNS_ON) return null;
  return (
    <p className={styles.hidden}>
      <Link href={`/${lang}/play`}>
        <SignPicture sign={sign} />
        <span className={styles.text}>
          <span className='srOnly'>{t.names[sign]}. </span>
          {t.hidden}
        </span>
      </Link>
    </p>
  );
}

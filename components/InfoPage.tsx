import Link from 'next/link';
import Seo from './Seo';
import { CRYSTALS_ON } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';
import { BOOKING_URL, EMAIL, PHONE } from '@/lib/site';

type Props = { page: 'accessibility' | 'privacy' | 'terms'; drafts: boolean };

/** A page of short lists: the accessibility statement, the privacy policy and the terms. */
export default function InfoPage({ page, drafts }: Props) {
  const lang = useLang();
  const { [page]: t, common } = useT();
  // A section whose lines are all drafts disappears with them.
  const sections = t.sections
    .filter((section) => (BOOKING_URL || !('booking' in section)) && (CRYSTALS_ON || !('coupon' in section)))
    .map(({ title, items }) => ({ title, items: items.filter((item) => drafts || !item.missing) }))
    .filter(({ items }) => items.length > 0);

  return (
    <div className='page'>
      <Seo page={page} />
      <h1>{t.title}</h1>
      <p className='lead'>{t.lead}</p>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul className='list'>
            {section.items.map((item) => (
              <li key={item.text}>
                {item.missing && <strong>{common.draft}: </strong>}
                {item.text}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className='after'>
        <Link href={`/${lang}/contact`} className='button'>
          {t.contact}
        </Link>
      </p>
      <p className='after'>
        <a href={PHONE.url} dir='ltr'>
          {PHONE.label}
        </a>
        <br />
        <a href={`mailto:${EMAIL}`} dir='ltr'>
          {EMAIL}
        </a>
      </p>
      <p>{t.updated}</p>
    </div>
  );
}

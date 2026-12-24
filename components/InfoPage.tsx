import Link from 'next/link';
import Seo from './Seo';
import { useLang, useT } from '@/lib/i18n';

type Props = { page: 'accessibility' | 'privacy' | 'terms'; drafts: boolean };

/** A page of short lists: the accessibility statement, the privacy policy and the terms. */
export default function InfoPage({ page, drafts }: Props) {
  const lang = useLang();
  const { [page]: t, common } = useT();
  return (
    <div className='page'>
      <Seo page={page} />
      <h1>{t.title}</h1>
      <p className='lead'>{t.lead}</p>
      {t.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul className='list'>
            {section.items
              .filter((item) => drafts || !item.missing)
              .map((item) => (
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
      <p>{t.updated}</p>
    </div>
  );
}

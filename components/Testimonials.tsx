import styles from './Testimonials.module.css';
import { testimonials } from '@/data/testimonials';
import { useLang, useT } from '@/lib/i18n';

export default function Testimonials({ drafts }: { drafts: boolean }) {
  const lang = useLang();
  const { testimonials: t, common } = useT();
  const isDraft = testimonials.length === 0;
  if (isDraft && !drafts) return null;

  const items = isDraft
    ? t.placeholders.map((quote) => ({ quote, name: t.placeholderName, business: t.placeholderBusiness }))
    : testimonials.map((item) => ({ quote: item.quote[lang], name: item.name[lang], business: item.business[lang] }));

  return (
    <section className={styles.section} aria-labelledby='testimonials'>
      <h2 id='testimonials' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.quote}>
            <figure className={styles.item}>
              {isDraft && <span className={styles.draft}>{common.draft}</span>}
              <blockquote className={styles.quote}>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <br />
                {item.business}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

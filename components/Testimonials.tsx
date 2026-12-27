import styles from './Testimonials.module.css';
import { testimonials } from '@/data/testimonials';
import { useLang, useT } from '@/lib/i18n';

type Item = (typeof testimonials)[number];

function Quote({ item }: { item: Item }) {
  const lang = useLang();
  const { testimonials: t } = useT();
  return (
    <figure>
      <blockquote className={styles.quote}>
        <p>{item.quote[lang]}</p>
      </blockquote>
      <figcaption className={styles.by}>
        <strong>{item.name[lang]}</strong>
        {item.role && <span>{item.role[lang]}</span>}
        {t.translated && <span>{t.translated}</span>}
      </figcaption>
    </figure>
  );
}

/** One client's words about the work process, for the contact page. */
export const ProcessQuote = () => {
  const item = testimonials.find(({ id }) => id === 'orly');
  return item && <Quote item={item} />;
};

/** Testimonials as text. It stands alone, so it can move to any page. */
export default function Testimonials() {
  const { testimonials: t } = useT();

  return (
    <section className={styles.section} aria-labelledby='testimonials'>
      <h2 id='testimonials' className={styles.title}>
        {t.title}
      </h2>
      <ul className={styles.list}>
        {testimonials.map((item) => (
          <li key={item.id}>
            <Quote item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

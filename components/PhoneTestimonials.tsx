import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './PhoneTestimonials.module.css';
import { testimonials } from '@/data/testimonials';
import { useLang, useT } from '@/lib/i18n';

/**
 * WhatsApp screenshots in phones. One phone stands in front with a neighbour on each side,
 * and the row loops, so a few testimonials fill the stage without posing as more clients.
 */
export default function PhoneTestimonials() {
  const lang = useLang();
  const { testimonials: t } = useT();
  const [active, setActive] = useState(0);
  const touchX = useRef(0);
  const count = testimonials.length;

  const go = (step: number) => setActive((now) => (now + step + count) % count);
  // Towards the reading direction is "next", in Hebrew as in English.
  const forward = lang === 'he' ? 1 : -1;

  const place = (index: number) => {
    const offset = (index - active + count) % count;
    if (offset === 0) return 'front';
    if (offset === 1) return 'next';
    return offset === count - 1 ? 'previous' : 'away';
  };

  return (
    <section className={styles.section} aria-labelledby='phones'>
      <h2 id='phones' className={styles.title}>
        {t.phoneTitle}
      </h2>
      <ul
        className={styles.stage}
        aria-live='polite'
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 40) go(Math.sign(moved) * forward);
        }}
      >
        {testimonials.map((item, index) => {
          const at = place(index);
          return (
            <li
              key={item.id}
              className={styles.phone}
              data-at={at}
              aria-hidden={at !== 'front'}
              onClick={at === 'front' ? undefined : () => setActive(index)}
            >
              <div className={styles.screen}>
                <div className={styles.bar}>
                  {item.photo ? (
                    <Image src={item.photo} alt='' width={40} height={40} className={styles.photo} />
                  ) : (
                    <span className={styles.photo} aria-hidden='true'>
                      {item.name[lang][0]}
                    </span>
                  )}
                  {item.name[lang]}
                </div>
                <div className={styles.chat}>
                  <Image {...item.image} alt={item.message} lang='he' sizes='22rem' className={styles.shot} />
                </div>
                <div className={styles.input} aria-hidden='true'>
                  <span />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {count > 1 && (
        <div className={styles.controls}>
          <button type='button' className='pressable' aria-label={t.previous} onClick={() => go(-1)}>
            <span aria-hidden='true'>{lang === 'he' ? '>' : '<'}</span>
          </button>
          <button type='button' className='pressable' aria-label={t.next} onClick={() => go(1)}>
            <span aria-hidden='true'>{lang === 'he' ? '<' : '>'}</span>
          </button>
        </div>
      )}
    </section>
  );
}

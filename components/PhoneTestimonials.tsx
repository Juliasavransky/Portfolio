import Image from 'next/image';
import { type PointerEvent, useRef, useState } from 'react';
import styles from './PhoneTestimonials.module.css';
import { testimonials } from '@/data/testimonials';
import { useLang, useT } from '@/lib/i18n';

/** A swipe counts when it is long enough, or quick enough. */
const SWIPE = 60;
const FLICK = 0.3;
/** Her words are the high point of the page's story, so they stand large above the phones, and her phone comes first. */
const LEAD = testimonials.findIndex(({ id }) => id === 'gemma');

/**
 * WhatsApp screenshots in phones. One phone stands in front with a neighbour on each side,
 * and the row loops, so a few testimonials fill the stage without posing as more clients.
 */
export default function PhoneTestimonials() {
  const lang = useLang();
  const { testimonials: t } = useT();
  const [active, setActive] = useState(LEAD);
  const stage = useRef<HTMLUListElement>(null);
  const touch = useRef<{ id: number; x: number; time: number } | null>(null);
  const count = testimonials.length;

  const go = (step: number) => setActive((now) => (now + step + count) % count);
  // Towards the reading direction is "next", in Hebrew as in English.
  const forward = lang === 'he' ? 1 : -1;

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    touch.current = { id: e.pointerId, x: e.clientX, time: e.timeStamp };
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== touch.current?.id || !stage.current) return;
    stage.current.dataset.dragging = 'true';
    stage.current.style.setProperty('--drag', `${(e.clientX - touch.current.x) * 0.8}px`);
  };
  const onEnd = (e: PointerEvent) => {
    if (e.pointerId !== touch.current?.id) return;
    const { x, time } = touch.current;
    touch.current = null;
    delete stage.current?.dataset.dragging;
    stage.current?.style.removeProperty('--drag');
    // The browser cancels the touch when it turns into a scroll of the page.
    if (e.type === 'pointercancel') return;
    const moved = e.clientX - x;
    const speed = Math.abs(moved) / (e.timeStamp - time);
    if (Math.abs(moved) > SWIPE || (Math.abs(moved) > 10 && speed > FLICK)) go(Math.sign(moved) * forward);
  };

  const place = (index: number) => {
    const offset = (index - active + count) % count;
    if (offset === 0) return 'front';
    if (offset === 1) return 'next';
    return offset === count - 1 ? 'previous' : 'away';
  };

  return (
    <section className={styles.section} aria-labelledby='phones'>
      <figure className={styles.lead}>
        <blockquote>{testimonials[LEAD].quote[lang]}</blockquote>
        <figcaption>
          {testimonials[LEAD].name[lang]} {t.translated && <small>{t.translated}</small>}
        </figcaption>
      </figure>
      <h2 id='phones' className={styles.title}>
        {t.phoneTitle}
      </h2>
      <ul
        className={styles.stage}
        ref={stage}
        aria-live='polite'
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onEnd}
        onPointerCancel={onEnd}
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
          <button type='button' aria-label={t.previous} onClick={() => go(-1)}>
            <span aria-hidden='true'>{lang === 'he' ? '>' : '<'}</span>
          </button>
          <button type='button' aria-label={t.next} onClick={() => go(1)}>
            <span aria-hidden='true'>{lang === 'he' ? '<' : '>'}</span>
          </button>
        </div>
      )}
    </section>
  );
}

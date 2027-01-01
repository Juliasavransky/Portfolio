import Image from 'next/image';
import { type PointerEvent, useRef, useState } from 'react';
import styles from './PhoneTestimonials.module.css';
import { type Testimonial, testimonials as all } from '@/data/testimonials';
import { useLang, useT } from '@/lib/i18n';

/** The phones show WhatsApp screenshots only. Words from elsewhere stay in the text list. */
const testimonials = all.filter(
  (item): item is Testimonial & { image: NonNullable<Testimonial['image']> } => item.image !== null
);

/** A swipe counts when it is long enough, or quick enough. */
const SWIPE = 60;
const FLICK = 0.3;

/** The top of a real phone: the hour, the camera and the battery. The same in both languages. */
const StatusBar = () => (
  <div className={styles.status} dir='ltr' aria-hidden='true'>
    <span>13:10</span>
    <i />
    <svg viewBox='0 0 52 14'>
      <path d='M1 13V9.5h2.5V13zM5 13V7h2.5v6zM9 13V4h2.5v9zM13 13V1h2.5v12zM24.5 13l-2.5-3q2.5-2 5 0zM20 7.5q4.5-4 9 0l-1.300 1.600q-3.200-2.700-6.400 0zM17.5 4.5q7-6 14 0L30.200 6q-5.700-4.700-11.400 0zM37.5 4.5h8v5h-8z' />
      <rect x='35.5' y='2.5' width='12' height='9' rx='2.5' fill='none' stroke='currentColor' />
      <path d='M49 5.5q2 1.5 0 3z' />
    </svg>
  </div>
);

/**
 * WhatsApp screenshots in phones. One phone stands in front with a neighbour on each side,
 * and the row loops, so a few testimonials fill the stage without posing as more clients.
 */
export default function PhoneTestimonials() {
  const lang = useLang();
  const { testimonials: t } = useT();
  const [active, setActive] = useState(0);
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
                <StatusBar />
                <div className={styles.bar}>
                  <svg viewBox='0 0 24 24' className={styles.back} aria-hidden='true'>
                    <path d='M15 4.5 7.5 12l7.5 7.5' />
                  </svg>
                  {item.photo ? (
                    <Image src={item.photo} alt='' width={40} height={40} className={styles.photo} />
                  ) : (
                    <span className={styles.photo} aria-hidden='true'>
                      {item.name[lang][0]}
                    </span>
                  )}
                  <span className={styles.name}>{item.name[lang]}</span>
                  <svg viewBox='0 0 24 24' aria-hidden='true'>
                    <rect x='2.5' y='6.5' width='12.5' height='11' rx='2.5' />
                    <path d='m15 11 6-3.5v9L15 13' />
                  </svg>
                  <svg viewBox='0 0 24 24' aria-hidden='true'>
                    <path d='M7 3.5 10 8 8 10.5c1 2.5 3 4.5 5.5 5.5L16 14l4.5 3c0 2-1.5 3.5-3.5 3.5C9.5 20.5 3.5 14.5 3.5 7c0-2 1.5-3.5 3.5-3.5z' />
                  </svg>
                </div>
                <div className={styles.chat}>
                  <Image {...item.image} alt={item.message} lang='he' sizes='22rem' className={styles.shot} />
                </div>
                <div className={styles.input} aria-hidden='true'>
                  <span>
                    <svg viewBox='0 0 24 24'>
                      <circle cx='12' cy='12' r='8.5' />
                      <path d='M8.5 14c1.8 2.200 5.200 2.200 7 0M9 9.5v.5M15 9.5v.5' />
                    </svg>
                  </span>
                  <b>
                    <svg viewBox='0 0 24 24'>
                      <rect x='9' y='3.5' width='6' height='11' rx='3' />
                      <path d='M5.5 11.5c0 8 13 8 13 0M12 17.5v3' />
                    </svg>
                  </b>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {count > 1 && (
        <div className={styles.controls}>
          <button type='button' aria-label={t.previous} onClick={() => go(-1)}>
            <span aria-hidden='true' dir='ltr'>{lang === 'he' ? '>' : '<'}</span>
          </button>
          <button type='button' aria-label={t.next} onClick={() => go(1)}>
            <span aria-hidden='true' dir='ltr'>{lang === 'he' ? '<' : '>'}</span>
          </button>
        </div>
      )}
    </section>
  );
}

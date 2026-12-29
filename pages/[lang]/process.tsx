import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import BookingCalendar from '@/components/BookingCalendar';
import Faq from '@/components/Faq';
import HiddenCrystal from '@/components/HiddenCrystal';
import ProcessPicture from '@/components/ProcessPicture';
import Seo from '@/components/Seo';
import SketchToSite from '@/components/SketchToSite';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths, useLang, useT } from '@/lib/i18n';
import { BOOKING_URL } from '@/lib/site';
import styles from '@/styles/process.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function Process({ drafts }: DraftProps) {
  const lang = useLang();
  const { process: t, common } = useT();
  const [stage, setStage] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // The step that crosses the middle of the screen decides what the wide-screen picture shows.
  useEffect(() => {
    const steps = [...(list.current?.children ?? [])];
    const observer = new IntersectionObserver(
      () => {
        // Measured, not taken from the event, because a jump down the page skips steps.
        const passed = steps.filter((step) => step.getBoundingClientRect().top <= window.innerHeight / 2);
        setStage(Math.max(0, passed.length - 1));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Seo page='process' />
      <SketchToSite />
      <div className='page'>
        <ul className={styles.facts}>
          {t.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        {drafts && (
          <ul className={styles.missing}>
            {t.missing.map((item) => (
              <li key={item}>
                <strong>{common.draft}:</strong> {item}
              </li>
            ))}
          </ul>
        )}
        <HiddenCrystal name='bolt' />
        <div className={styles.columns}>
          <ol ref={list} className={styles.steps}>
            {t.steps.map((step, i) => (
              <li key={step.title} data-current={i === stage}>
                <h2>
                  <span className={styles.number}>{i + 1}</span> {step.title}
                </h2>
                <div className={styles.small}>
                  <ProcessPicture stage={i} title={step.title} />
                </div>
                {step.note && <p className={styles.note}>{step.note}</p>}
                <dl>
                  <div>
                    <dt>{t.me}</dt>
                    <dd>{step.me}</dd>
                  </div>
                  <div>
                    <dt>{t.you}</dt>
                    <dd>{step.you}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
          <div className={styles.big}>
            <ProcessPicture stage={stage} title={t.steps[stage].title} />
          </div>
        </div>
        <div className={styles.finish}>
          <div>
            <h2>{t.paymentsTitle}</h2>
            <p className='lead'>{t.payments}</p>
          </div>
          <div>
            {BOOKING_URL ? (
              <BookingCalendar intro={t.end} />
            ) : (
              <>
                <p className='lead'>{t.end}</p>
                <Link href={`/${lang}/contact`} className='button'>
                  {t.cta}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <Faq drafts={drafts} short />
    </>
  );
}

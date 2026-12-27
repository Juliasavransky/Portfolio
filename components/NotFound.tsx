import Head from 'next/head';
import Link from 'next/link';
import { type FocusEvent, type MouseEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import Hut from './Hut';
import styles from './NotFound.module.css';
import { useLang, useT } from '@/lib/i18n';

/** How long the hut faces us after the cursor has left. */
const STAY_MS = 1500;

/** The witch's hut takes the place of the 0. It turns around on hover, focus or a first tap, and a click goes home. */
export default function NotFound() {
  const { common } = useT();
  const home = `/${useLang()}/home`;
  const [awake, setAwake] = useState(false);
  const near = useRef(false);
  const done = useRef(false);
  const touch = useRef(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const sleepSoon = () => {
    clearTimeout(timer.current);
    if (done.current && !near.current) timer.current = window.setTimeout(() => setAwake(false), STAY_MS);
  };
  const wake = () => {
    clearTimeout(timer.current);
    near.current = true;
    if (!awake) done.current = false;
    setAwake(true);
  };
  const leave = () => {
    near.current = false;
    sleepSoon();
  };

  return (
    <div className={`page ${styles.page}`}>
      <Head>
        <title>{`404: ${common.notFound} | Web Witch`}</title>
      </Head>
      <Link
        href={home}
        className={styles.code}
        draggable={false}
        onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && wake()}
        onPointerLeave={(event: PointerEvent) => event.pointerType === 'mouse' && leave()}
        onPointerDown={(event: PointerEvent) => {
          touch.current = event.pointerType !== 'mouse';
        }}
        onFocus={(event: FocusEvent<HTMLElement>) => event.currentTarget.matches(':focus-visible') && wake()}
        onBlur={leave}
        onClick={(event: MouseEvent) => {
          // There is no hover on a touch screen: the first tap wakes the hut, the next one goes home
          if (touch.current && !awake) {
            event.preventDefault();
            wake();
          }
        }}
      >
        <span className='srOnly'>{common.notFoundLink}</span>
        <span aria-hidden='true'>4</span>
        <span className={styles.middle} aria-hidden='true'>
          <noscript>0</noscript>
          <Hut
            awake={awake}
            className={styles.hut}
            onDone={() => {
              done.current = true;
              sleepSoon();
            }}
          />
        </span>
        <span aria-hidden='true'>4</span>
      </Link>
      <div>
        <h1>{common.notFound}</h1>
        <p className='lead'>{common.notFoundHint}</p>
        <Link href={home} className='button'>
          {common.backHome}
        </Link>
      </div>
    </div>
  );
}

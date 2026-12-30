import { Fragment, useEffect, useRef, useState } from 'react';
import Dots from './Dots';
import styles from './Toolbox.module.css';
import { useOptions } from '@/lib/a11y';
import { useT } from '@/lib/i18n';
import { dropTags } from '@/lib/toolPile';

const TOOLS = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Redux', 'SCSS',
  'Material UI', 'WordPress', 'Gutenberg', 'Headless', 'Figma', 'Zeplin', 'Git', 'UX', 'UI',
];

/**
 * Julia's tools as tags in rows. When the box is on the screen they fall into a pile, and a button puts them back.
 * With reduced motion, or without the script, the rows simply stay.
 * The idea comes from "Physics Tags" by ReactHive (21st.dev).
 */
export default function Toolbox() {
  const { about: t } = useT();
  const still = useOptions().includes('still');
  const [seen, setSeen] = useState(false);
  const [tidy, setTidy] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const watcher = new IntersectionObserver(([{ isIntersecting }]) => isIntersecting && setSeen(true), { rootMargin: '0px 0px -25% 0px' });
    // The title stands under the rows, so once it shows, the fall can be seen.
    watcher.observe(stage.current!.querySelector('h2')!);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    const box = stage.current!;
    if (!seen || tidy || still || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stopped = false;
    let putBack = () => {};
    let timer = 0;
    const drop = async () => {
      const stop = await dropTags(box, [...box.querySelectorAll('li')], [...box.querySelectorAll<HTMLElement>('h2 span')]);
      if (stopped) stop();
      else putBack = stop;
    };
    let size = '';
    // Runs at once, and again when the box changes its size.
    const sizes = new ResizeObserver(() => {
      const now = `${box.offsetWidth} ${box.offsetHeight}`;
      if (now === size) return;
      const first = !size;
      size = now;
      putBack();
      putBack = () => {};
      clearTimeout(timer);
      timer = window.setTimeout(drop, first ? 0 : 250);
    });
    sizes.observe(box);
    return () => {
      stopped = true;
      clearTimeout(timer);
      sizes.disconnect();
      putBack();
    };
  }, [seen, tidy, still]);

  return (
    <>
      <section className={styles.section} aria-labelledby='tools'>
        <div ref={stage} className={styles.stage}>
          <h2 id='tools'>
            {t.tools.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span>{word}</span>{' '}
              </Fragment>
            ))}
          </h2>
          <ul dir='ltr'>
            {TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
        <button type='button' className={styles.tidy} onClick={() => setTidy(!tidy)}>
          {tidy ? t.mess : t.tidy}
        </button>
      </section>
      <Dots color='purple' className={styles.edge} />
    </>
  );
}

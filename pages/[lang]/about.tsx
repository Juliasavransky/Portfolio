import { type CSSProperties, Fragment } from 'react';
import Closing from '@/components/Closing';
import CodePortrait from '@/components/CodePortrait';
import Dots from '@/components/Dots';
import HiddenCrystal from '@/components/HiddenCrystal';
import Seo from '@/components/Seo';
import Testimonials from '@/components/Testimonials';
import Toolbox from '@/components/Toolbox';
import { langPaths, langProps, useT } from '@/lib/i18n';
import styles from '@/styles/about.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

/** The part that is shown in large type, across the page. */
const STATEMENT = 2;

/** Lights the words up one by one while the visitor scrolls. */
const Words = ({ text }: { text: string }) =>
  text.split(' ').map((word, i) => (
    <Fragment key={i}>
      <span style={{ '--i': i } as CSSProperties}>{word}</span>{' '}
    </Fragment>
  ));

export default function About() {
  const { about } = useT();
  const [hello, ...parts] = about.parts;
  return (
    <>
      <Seo page='about' />
      <div className='page'>
        <div className={styles.top}>
          <div>
            <h1>
              <span className='topic'>{about.topic} </span>
              {about.title}
            </h1>
            <p className={styles.hello}>
              {hello.text} <strong>{hello.strong}</strong>
            </p>
          </div>
          <CodePortrait />
        </div>
        <div className={styles.parts}>
          {parts.map(({ text, strong }, i) => (
            <p key={text} className={i === STATEMENT ? styles.statement : undefined}>
              {text} {strong && <strong>{i === STATEMENT ? <Words text={strong} /> : strong}</strong>}
            </p>
          ))}
        </div>
        <HiddenCrystal name='star' />
      </div>
      <Dots color='purple' up />
      <Toolbox />
      <Testimonials />
      <Dots color='yellow' />
      <Closing />
    </>
  );
}

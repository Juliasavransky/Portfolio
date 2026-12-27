import Image from 'next/image';
import { type CSSProperties, Fragment } from 'react';
import Closing from '@/components/Closing';
import Seo from '@/components/Seo';
import Testimonials from '@/components/Testimonials';
import { langPaths, langProps, useT } from '@/lib/i18n';
import styles from '@/styles/about.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

const TOOLS =
  'HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Redux, SCSS, Material UI, WordPress, Gutenberg, Headless, Figma, Zeplin, Git, UX, UI';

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
            <h1>{about.title}</h1>
            <p className={styles.hello}>
              {hello.text} <strong>{hello.strong}</strong>
            </p>
          </div>
          <div className={styles.lens}>
            <Image src='/images/myProfile.jpg' alt={about.photoAlt} width={408} height={428} priority />
          </div>
        </div>
        <div className={styles.parts}>
          {parts.map(({ text, strong }, i) => (
            <p key={text} className={i === STATEMENT ? styles.statement : undefined}>
              {text} {strong && <strong>{i === STATEMENT ? <Words text={strong} /> : strong}</strong>}
            </p>
          ))}
        </div>
        <div className={styles.tools}>
          <h2>{about.tools}</h2>
          <p dir='ltr'>{TOOLS}</p>
        </div>
      </div>
      <Testimonials />
      <Closing />
    </>
  );
}

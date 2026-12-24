import Image from 'next/image';
import Seo from '@/components/Seo';
import Testimonials from '@/components/Testimonials';
import { langPaths, langProps, useT } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

const TOOLS =
  'HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Redux, SCSS, Material UI, WordPress, Gutenberg, Headless, Figma, Zeplin, Git, UX, UI';

export default function About() {
  const { about } = useT();
  return (
    <>
      <Seo page='about' />
      <div className='page'>
        <h1>{about.title}</h1>
        <Image src='/images/myProfile.jpg' alt={about.photoAlt} width={408} height={428} priority />
        <br />
        {about.parts.map(({ text, strong }) => (
          <p key={text} className='lead'>
            {text} <strong>{strong}</strong>
          </p>
        ))}
        <h2>{about.tools}</h2>
        <p dir='ltr'>{TOOLS}</p>
      </div>
      <Testimonials />
    </>
  );
}

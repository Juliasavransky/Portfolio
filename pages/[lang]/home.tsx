import Hero from '@/components/Hero';
import Seo from '@/components/Seo';
import { langPaths, langProps } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Home() {
  return (
    <>
      <Seo page='home' />
      <Hero />
    </>
  );
}

import { useState } from 'react';
import Clients from '@/components/Clients';
import Ending from '@/components/Ending';
import Hero from '@/components/Hero';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import Work, { isSite, type Site } from '@/components/Work';
import type { Feeling } from '@/lib/feelings';
import { langPaths, langProps } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

/**
 * The page is one story in five scenes: a dream and the feeling behind it (Hero), sites that began with a feeling
 * (Work, Clients), a dream that came true (PhoneTestimonials), and the visitor's own (Ending).
 */
export default function Home() {
  const [choice, setChoice] = useState<Feeling | null>(null);
  const [site, setSite] = useState<Site>('calm');

  const choose = (feeling: Feeling) => {
    setChoice(feeling);
    // Its site already waits open further down the page.
    if (isSite(feeling)) setSite(feeling);
  };

  return (
    <>
      <Seo page='home' />
      <Hero choice={choice} onChoose={choose} />
      <Work open={site} onOpen={setSite} />
      <Clients />
      <PhoneTestimonials />
      <Ending choice={choice} />
    </>
  );
}

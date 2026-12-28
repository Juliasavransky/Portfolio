import { useState } from 'react';
import { flushSync } from 'react-dom';
import Clients from '@/components/Clients';
import Ending from '@/components/Ending';
import Feelings, { type Choice } from '@/components/Feelings';
import Hero from '@/components/Hero';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import Work, { goToSite } from '@/components/Work';
import { langPaths, langProps } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

/**
 * The page is one story in five scenes: a dream (Hero), the feeling behind it (Feelings),
 * sites that began with a feeling (Work, Clients), a dream that came true (PhoneTestimonials), and the visitor's own (Ending).
 */
export default function Home() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [site, setSite] = useState(0);

  const choose = (next: Choice) => {
    // The site has to be open before the page can move to it.
    flushSync(() => {
      setChoice(next);
      if (next !== 'unsure') setSite(next);
    });
    if (next !== 'unsure') goToSite(next);
  };

  return (
    <>
      <Seo page='home' />
      <Hero />
      <Feelings choice={choice} onChoose={choose} />
      <Work open={site} onOpen={setSite} />
      <Clients />
      <PhoneTestimonials />
      <Ending choice={choice} />
    </>
  );
}

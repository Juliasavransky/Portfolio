import ClientLetter from '@/components/ClientLetter';
import Clients from '@/components/Clients';
import Closing from '@/components/Closing';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import TypingHero from '@/components/TypingHero';
import Work from '@/components/Work';
import { langPaths, langProps } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Home() {
  return (
    <>
      <Seo page='home' />
      <TypingHero />
      <Work />
      <ClientLetter />
      <PhoneTestimonials />
      <Clients />
      <Closing />
    </>
  );
}

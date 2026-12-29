import ClientLetter from '@/components/ClientLetter';
import Clients from '@/components/Clients';
import Closing from '@/components/Closing';
import Faq from '@/components/Faq';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import TypingHero from '@/components/TypingHero';
import Work from '@/components/Work';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function Home({ drafts }: DraftProps) {
  return (
    <>
      <Seo page='home' />
      <TypingHero />
      <Work />
      <ClientLetter />
      <PhoneTestimonials />
      <Clients />
      <Faq drafts={drafts} />
      <Closing />
    </>
  );
}

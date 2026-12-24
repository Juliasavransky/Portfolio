import Clients from '@/components/Clients';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function Home({ drafts }: DraftProps) {
  return (
    <>
      <Seo page='home' />
      <Hero />
      <Clients />
      <PhoneTestimonials />
      <Faq drafts={drafts} />
    </>
  );
}

import type { GetStaticProps } from 'next';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import PhoneTestimonials from '@/components/PhoneTestimonials';
import Seo from '@/components/Seo';
import { showDrafts } from '@/lib/drafts';
import { type Lang, langPaths } from '@/lib/i18n';

type Props = { lang: Lang; drafts: boolean };

export const getStaticPaths = langPaths;
export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
  props: { lang: params?.lang as Lang, drafts: showDrafts() },
});

export default function Home({ drafts }: Props) {
  return (
    <>
      <Seo page='home' />
      <Hero />
      <PhoneTestimonials />
      <Faq drafts={drafts} />
    </>
  );
}

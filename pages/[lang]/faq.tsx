import Dots from '@/components/Dots';
import Faq from '@/components/Faq';
import Seo from '@/components/Seo';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function FaqPage({ drafts }: DraftProps) {
  return (
    <>
      <Seo page='faq' />
      <Dots color='bg' />
      <Faq drafts={drafts} page />
    </>
  );
}

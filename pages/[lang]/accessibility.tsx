import InfoPage from '@/components/InfoPage';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function Accessibility({ drafts }: DraftProps) {
  return <InfoPage page='accessibility' drafts={drafts} />;
}

import InfoPage from '@/components/InfoPage';
import { type DraftProps, draftProps } from '@/lib/drafts';
import { langPaths } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = draftProps;

export default function Terms({ drafts }: DraftProps) {
  return <InfoPage page='terms' drafts={drafts} />;
}

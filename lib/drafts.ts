import type { GetStaticProps } from 'next';
import type { Lang } from './i18n';

/** Unfinished content shows in Vercel previews and in development, never in production. Build time only. */
const showDrafts = () => process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';

export type DraftProps = { lang: Lang; drafts: boolean };
export const draftProps: GetStaticProps<DraftProps> = ({ params }) => ({
  props: { lang: params?.lang as Lang, drafts: showDrafts() },
});

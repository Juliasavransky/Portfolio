import type { GetServerSideProps } from 'next';
import { isLang, type Lang } from '@/lib/i18n';

/** Any address that does not exist under /he or /en. The general 404 page cannot know the language, this one can. */
export { default } from '@/components/NotFound';

export const getServerSideProps: GetServerSideProps<{ lang: Lang }> = async ({ params, res }) => {
  if (!isLang(params?.lang)) return { notFound: true };
  res.statusCode = 404;
  return { props: { lang: params.lang } };
};

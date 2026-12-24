/** Unfinished content shows in Vercel previews and in development, never in production. Build time only. */
export const showDrafts = () => process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development';

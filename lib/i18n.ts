import { createContext, useContext } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import en from '@/i18n/en';
import he from '@/i18n/he';

export type Lang = 'he' | 'en';
/** The pages of the main menu. */
export const PAGES = ['home', 'about', 'process', 'projects', 'contact'] as const;
/** The pages that only the footer links to. */
export const INFO_PAGES = ['faq', 'accessibility', 'privacy', 'terms', 'sitemap'] as const;
export type PageName = (typeof PAGES)[number] | (typeof INFO_PAGES)[number];

const dictionaries = { he, en };

export const LangContext = createContext<Lang>('he');
export const useLang = () => useContext(LangContext);
export const useT = () => dictionaries[useLang()];

export const isLang = (value: unknown): value is Lang => value === 'he' || value === 'en';

export const langPaths: GetStaticPaths = () => ({
  paths: [{ params: { lang: 'he' } }, { params: { lang: 'en' } }],
  fallback: false,
});
export const langProps: GetStaticProps<{ lang: Lang }> = ({ params }) => ({ props: { lang: params?.lang as Lang } });

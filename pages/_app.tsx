import type { AppProps } from 'next/app';
import Analytics from '@/components/Analytics';
import Layout from '@/components/Layout';
import { type Lang, LangContext } from '@/lib/i18n';
import { fontVariables } from '@/styles/fonts';
import '@/styles/global.css';

export default function App({ Component, pageProps }: AppProps<{ lang?: Lang }>) {
  return (
    <LangContext.Provider value={pageProps.lang ?? 'he'}>
      <Analytics />
      <div className={`app ${fontVariables}`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </LangContext.Provider>
  );
}

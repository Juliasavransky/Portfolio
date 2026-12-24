import { type DocumentProps, Head, Html, Main, NextScript } from 'next/document';
import { isLang } from '@/lib/i18n';

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  const fromUrl = __NEXT_DATA__.query.lang;
  const lang = isLang(fromUrl) ? fromUrl : 'he';
  return (
    <Html lang={lang} dir={lang === 'he' ? 'rtl' : 'ltr'}>
      <Head>
        <link rel='icon' href='/favicon.ico' />
        <link rel='apple-touch-icon' href='/apple-touch-icon.png' />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

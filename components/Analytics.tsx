import Script from 'next/script';

const ID = process.env.NEXT_PUBLIC_GA_ID;

/** GA4. Off until NEXT_PUBLIC_GA_ID is set. GA4 records in-site navigation by itself. */
export default function Analytics() {
  if (!ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} />
      <Script id='ga4'>
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ID}');`}
      </Script>
    </>
  );
}

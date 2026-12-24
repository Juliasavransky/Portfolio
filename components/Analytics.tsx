import Script from 'next/script';
import { GA_ID, useConsent } from '@/lib/consent';

/** GA4. Off until NEXT_PUBLIC_GA_ID is set and the visitor agrees. GA4 records in-site navigation by itself. */
export default function Analytics() {
  const consent = useConsent();
  if (!GA_ID || consent !== 'yes') return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <Script id='ga4'>
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}

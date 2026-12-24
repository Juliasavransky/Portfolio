import Head from 'next/head';
import { type PageName, useLang, useT } from '@/lib/i18n';
import { SITE_URL, SOCIAL } from '@/lib/site';

const graph = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: 'Web Witch',
  legalName: 'WebWitch Creative Design',
  url: SITE_URL,
  description: 'Boutique web studio for creative and spiritual businesses in Israel.',
  founder: { '@type': 'Person', name: 'Julia Savransky-Perl', jobTitle: 'Web Designer & Developer' },
  areaServed: { '@type': 'Country', name: 'Israel' },
  knowsLanguage: ['he', 'en'],
  sameAs: SOCIAL.map(({ url }) => url),
};

export default function Seo({ page }: { page: PageName }) {
  const lang = useLang();
  const { title, description } = useT().meta[page];
  const url = `${SITE_URL}/${lang}/${page}`;
  const image = `${SITE_URL}/images/og-image.png`;
  return (
    <Head>
      <title>{title}</title>
      <meta name='description' content={description} />
      <link rel='canonical' href={url} />
      <link rel='alternate' hrefLang='he' href={`${SITE_URL}/he/${page}`} />
      <link rel='alternate' hrefLang='en' href={`${SITE_URL}/en/${page}`} />
      <link rel='alternate' hrefLang='x-default' href={`${SITE_URL}/he/${page}`} />
      <meta property='og:type' content='website' />
      <meta property='og:site_name' content='Web Witch' />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:url' content={url} />
      <meta property='og:locale' content={lang === 'he' ? 'he_IL' : 'en_US'} />
      <meta property='og:image' content={image} />
      <meta name='twitter:card' content='summary_large_image' />
      {process.env.NEXT_PUBLIC_GSC_VERIFICATION && (
        <meta name='google-site-verification' content={process.env.NEXT_PUBLIC_GSC_VERIFICATION} />
      )}
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
    </Head>
  );
}

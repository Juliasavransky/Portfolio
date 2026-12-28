import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import styles from '@/components/try/Try.module.css';
import Cauldron from '@/components/try/Cauldron';
import Doodle from '@/components/try/Doodle';
import Forest from '@/components/try/Forest';
import type { Lang } from '@/lib/i18n';

/** Three design directions for the home page, for Julia to compare. In Hebrew only, and never in production. */
const DIRECTIONS = [
  { name: 'הקדרה', View: Cauldron },
  { name: 'השרבוט', View: Doodle },
  { name: 'הבית ביער', View: Forest },
];

export const getStaticPaths: GetStaticPaths = () => ({
  paths: process.env.VERCEL_ENV === 'production' ? [] : DIRECTIONS.map((_, i) => ({ params: { lang: 'he', n: String(i + 1) } })),
  fallback: false,
});
export const getStaticProps: GetStaticProps<{ lang: Lang; n: number }> = ({ params }) => ({
  props: { lang: params?.lang as Lang, n: Number(params?.n) },
});

export default function Try({ n }: { n: number }) {
  const { name, View } = DIRECTIONS[n - 1];
  return (
    <>
      <Head>
        <title>{`כיוון ${n}: ${name}`}</title>
        <meta name='robots' content='noindex' />
      </Head>
      <nav aria-label='כיווני עיצוב' className={styles.switch}>
        {DIRECTIONS.map((item, i) => (
          <Link key={item.name} href={`/he/try/${i + 1}`} aria-current={n === i + 1 ? 'page' : undefined}>
            <b>{i + 1}</b> {item.name}
          </Link>
        ))}
        <Link href='/he/home'>היום</Link>
      </nav>
      <View key={n} />
    </>
  );
}

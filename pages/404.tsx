import Head from 'next/head';
import Link from 'next/link';
import { useT } from '@/lib/i18n';

export default function NotFound() {
  const { common } = useT();
  return (
    <div className='page'>
      <Head>
        <title>{`${common.notFound} | Web Witch`}</title>
      </Head>
      <h1>{common.notFound}</h1>
      <Link href='/he/home' className='button'>
        {common.backHome}
      </Link>
    </div>
  );
}

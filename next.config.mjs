/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // The secret signs (lib/signs.ts) stay off in production until COUPON_SECRET is set. Only on or off gets into the pages.
    SIGNS_ON: process.env.VERCEL_ENV !== 'production' || process.env.COUPON_SECRET ? '1' : '',
  },
  async redirects() {
    return [
      { source: '/', destination: '/he/home', permanent: true },
      { source: '/:lang(he|en)', destination: '/:lang/home', permanent: true },
    ];
  },
};

export default nextConfig;

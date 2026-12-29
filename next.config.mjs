/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // The crystals (lib/crystals.ts) stay off in production until COUPON_SECRET is set. Only on or off gets into the pages.
    CRYSTALS_ON: process.env.VERCEL_ENV !== 'production' || process.env.COUPON_SECRET ? '1' : '',
    TRIAL: process.env.VERCEL_ENV === 'production' ? '' : '1',
  },
  async redirects() {
    return [
      { source: '/', destination: '/he/home', permanent: true },
      // The drawing board had its own page for a while. Now a key on the home page opens it.
      { source: '/:lang(he|en)/play', destination: '/:lang/home', permanent: false },
      { source: '/:lang(he|en)', destination: '/:lang/home', permanent: true },
    ];
  },
};

export default nextConfig;

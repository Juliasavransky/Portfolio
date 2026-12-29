/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Turns on components/PlayAgain.tsx, never on the live site.
  env: { TRIAL: process.env.VERCEL_ENV === 'production' ? '' : '1' },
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

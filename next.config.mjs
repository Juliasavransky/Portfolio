/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/', destination: '/he/home', permanent: false },
      { source: '/:lang(he|en)', destination: '/:lang/home', permanent: true },
    ];
  },
};

export default nextConfig;

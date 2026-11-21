/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'tailwindui.com',
        pathname: '**',
      }
    ]
  },
  // Korimal's (formerly Malchingu's) policies live on its own site; these two briefly lived here.
  async redirects() {
    return [
      {
        source: '/projects/malchingu/privacy-policy',
        destination: 'https://mal-chingu-web.vercel.app/privacy',
        permanent: true,
      },
      {
        source: '/projects/malchingu/terms-of-service',
        destination: 'https://mal-chingu-web.vercel.app/terms',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig

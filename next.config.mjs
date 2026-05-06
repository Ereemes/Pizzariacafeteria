/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/',
        has: [{ type: 'query', key: 'ref', value: 'whatsapp' }],
        destination: '/cardapio?utm_source=whatsapp&utm_medium=chat&utm_campaign=auto',
        permanent: false,
      },
    ]
  },
}

export default nextConfig

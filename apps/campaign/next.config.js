/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['assets.labstech.asia']
  },
  output: 'standalone',
  experimental: {
    appDir: true
  }
}

module.exports = nextConfig

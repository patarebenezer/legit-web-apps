/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  output: 'standalone',
  experimental: {},
  eslint: {},
  compiler: { styledComponents: true }
};

module.exports = nextConfig;

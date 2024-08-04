const withNextIntl = require('next-intl/plugin')();

/** @type {import('next').NextConfig} */
const nextConfig = withNextIntl({
  images: {
    remotePatterns: [
      {
        hostname: 'fkr.fi',
      },
    ],
  },
});

module.exports = nextConfig;

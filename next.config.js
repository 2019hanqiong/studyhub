/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.coursera.org' },
      { protocol: 'https', hostname: '**.edx.org' },
      { protocol: 'https', hostname: '**.bilibili.com' },
      { protocol: 'https', hostname: '**.ytimg.com' },
      { protocol: 'https', hostname: '**.khanacademy.org' },
    ],
  },
};

module.exports = nextConfig;

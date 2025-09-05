/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { serverActions: { bodySizeLimit: '50mb' } },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'commondatastorage.googleapis.com' },
      { protocol: 'https', hostname: 'archive.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' }
    ]
  }
};
export default nextConfig;
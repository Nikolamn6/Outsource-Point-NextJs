/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for shared/cPanel hosting -> generates the out/ directory
  output: 'export',
  // Every route gets its own folder with an index.html (e.g. /za-nas/index.html)
  trailingSlash: true,
  // Required for static export: skip the Next.js image optimization server
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

module.exports = nextConfig;

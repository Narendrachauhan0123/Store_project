/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};
module.exports = {
  // output: "standalone",
  crossOrigin: 'anonymous',
  images: {
    unoptimized: true,
  },
  compiler: {
    styledComponents: true,
  },
};

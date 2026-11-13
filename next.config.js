/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  experimental: {
    optimizeCss: true, // Inlines critical CSS (uses the `critters` dev dependency)
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  swcMinify: true,
  output: 'standalone', // Enable standalone output for Docker
  experimental: {
    outputFileTracingRoot: undefined,
  },
  images: {
    domains: ['localhost', 'staging.enxero.com', 'app.enxero.com'],
    unoptimized: false,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': require('path').resolve(__dirname, 'src'),
    };
    return config;
 
  // Add experimental features for better deployment
  experimental: {
    // appDir is now stable in Next.js 14+
  },
  // Ensure proper image optimization
  images: {
    domains: ['github.com', 'jsonplaceholder.typicode.com'],
  },
  // Add proper headers for security

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',

            value: 'DENY',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },

        ],
      },
    ];
  },
};

module.exports = nextConfig; 
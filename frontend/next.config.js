/** @type {import('next').NextConfig} */
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';
let apiHost = 'localhost';
let apiOrigin = 'http://localhost:3000';
try {
  const u = new URL(apiUrl);
  apiHost = u.hostname;
  apiOrigin = u.origin;
} catch {}

const nextConfig = {
  images: {
    remotePatterns: [
      // Backend API host (uploaded listing images)
      { protocol: 'https', hostname: apiHost },
      { protocol: 'http', hostname: apiHost },
      { protocol: 'https', hostname: '*.onrender.com' },
      // Avatar fallback service
      { protocol: 'https', hostname: 'ui-avatars.com' },
      // Placeholder images
      { protocol: 'https', hostname: 'via.placeholder.com' },
      // Sample avatars
      { protocol: 'https', hostname: 'i.pravatar.cc' },
      // Picsum placeholder images
      { protocol: 'https', hostname: 'picsum.photos' },
      // Unsplash
      { protocol: 'https', hostname: 'images.unsplash.com' },
      // Asset CDN (future production)
      { protocol: 'https', hostname: 'assets.gharsedeal.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 3600,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://nominatim.openstreetmap.org " +
              apiOrigin,
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
      {
        // Cache static assets aggressively
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  // Performance: enable SWC minification (default in 14+)
  swcMinify: true,
};

module.exports = nextConfig;

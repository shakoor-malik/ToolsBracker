import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@vercel/analytics', '@vercel/speed-insights', 'framer-motion'],
  },
  // Disable streaming metadata so all bots (including Google Search Console
  // verification crawler) always receive meta tags in the initial HTML <head>,
  // not injected via JS after hydration.
  htmlLimitedBots: /.*/,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // www → non-www (permanent 301, covers both http and https www variants)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.toolsbracker.com' }],
        destination: 'https://toolsbracker.com/:path*',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(self), browsing-topics=()' },
        ],
      },
    ]
  },
}

export default nextConfig

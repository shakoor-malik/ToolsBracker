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
      // www → non-www (permanent, covers both http and https www variants)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.toolsbracker.com' }],
        destination: 'https://toolsbracker.com/:path*',
        permanent: true,
      },
      // Phase 1 merges: duplicate/cannibalizing posts folded into their target.
      // Every destination is a live 200 page (no redirect chains).
      { source: '/blog/reaction-time-statistics', destination: '/blog/average-reaction-time-by-age', permanent: true },
      { source: '/blog/does-aim-training-work', destination: '/blog/is-aim-training-worth-it', permanent: true },
      { source: '/blog/average-typing-speed', destination: '/blog/average-typing-speed-by-age', permanent: true },
      { source: '/blog/is-52-wpm-good', destination: '/blog/what-is-a-good-wpm', permanent: true },
      { source: '/blog/cps-score-by-age', destination: '/blog/what-is-a-good-cps-score', permanent: true },
      { source: '/blog/how-to-increase-cps', destination: '/cps-test', permanent: true },
      { source: '/blog/color-blind-test', destination: '/color-blind-test', permanent: true },
      { source: '/blog/red-green-color-blind-test', destination: '/color-blind-test', permanent: true },
      { source: '/blog/hearing-age-test', destination: '/hearing-test', permanent: true },
      { source: '/blog/mental-age-test', destination: '/mental-age-test', permanent: true },
      // AdSense Phase 2 blog consolidation: merged posts 308 to their canonical.
      // Aim cluster -> is-aim-training-worth-it (joins the existing
      // does-aim-training-work redirect above).
      { source: '/blog/how-long-to-aim-train', destination: '/blog/is-aim-training-worth-it', permanent: true },
      { source: '/blog/what-aim-trainer-do-pros-use', destination: '/blog/is-aim-training-worth-it', permanent: true },
      // Hearing cluster -> hearing-frequency-by-age.
      { source: '/blog/normal-hearing-range-by-age', destination: '/blog/hearing-frequency-by-age', permanent: true },
      // Colour-blind cluster: enchroma + for-kids fold into the tool page.
      { source: '/blog/enchroma-color-blind-test', destination: '/color-blind-test', permanent: true },
      { source: '/blog/color-blind-test-for-kids', destination: '/color-blind-test', permanent: true },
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

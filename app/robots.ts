import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      // 1. Give them immediate access to your content
      allow: '/', 
      
      // 2. Clear out the clutter so they don't waste time on non-pages
      disallow: [
        '/api/',          // Blocks raw data endpoints
        '/_next/static/', // Blocks raw code chunks
        '/es/',           // Kept blocked for your hidden Spanish section
      ],
    },
    // 3. The "GPS" that makes them happiest. Handing them the map instantly.
    sitemap: 'https://toolsbracker.com/sitemap.xml',
  }
}
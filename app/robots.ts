import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/_next/static/',
        '/_next/data/',
        '/api/',
        '/es/',
      ],
    },
    sitemap: 'https://toolsbracker.com/sitemap.xml',
  }
}

import type { MetadataRoute } from 'next'
import { TOOLS, CATEGORY_HUBS } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts'

const TOP_TOOLS = new Set(['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer', 'number-memory'])
const TOP_TOOL_DATE = new Date('2026-05-04')
const STABLE_TOOL_DATE = new Date('2026-03-15')

export default function sitemap(): MetadataRoute.Sitemap {
  const hubPages: MetadataRoute.Sitemap = CATEGORY_HUBS.map((hub) => ({
    url: `https://toolsbracker.com/${hub.slug}`,
    lastModified: TOP_TOOL_DATE,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `https://toolsbracker.com/${tool.id}`,
    lastModified: TOP_TOOLS.has(tool.id) ? TOP_TOOL_DATE : STABLE_TOOL_DATE,
    changeFrequency: 'weekly' as const,
    priority: TOP_TOOLS.has(tool.id) ? 0.95 : 0.85,
  }))

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `https://toolsbracker.com/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const staticPages: MetadataRoute.Sitemap = [
    { url: 'https://toolsbracker.com/about',            lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: 'https://toolsbracker.com/about/shakoor',    lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: 'https://toolsbracker.com/contact',          lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.4 },
    { url: 'https://toolsbracker.com/privacy-policy',   lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.2 },
    { url: 'https://toolsbracker.com/terms-of-service', lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.2 },
  ]

  return [
    {
      url: 'https://toolsbracker.com',
      lastModified: TOP_TOOL_DATE,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://toolsbracker.com/blog',
      lastModified: new Date(BLOG_POSTS.reduce((latest, p) => p.lastModified > latest ? p.lastModified : latest, BLOG_POSTS[0].lastModified)),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    ...hubPages,
    ...toolPages,
    ...staticPages,
    ...blogPages,
  ]
}

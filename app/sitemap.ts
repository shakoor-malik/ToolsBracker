import type { MetadataRoute } from 'next'
import { TOOLS, CATEGORY_HUBS } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts'

const TOP_TOOLS = new Set(['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer', 'number-memory'])
const TOP_TOOL_DATE = new Date('2026-05-04')
const STABLE_TOOL_DATE = new Date('2026-03-15')

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Safe calculation for the latest blog post date
  const latestBlogDate = BLOG_POSTS.length > 0
    ? new Date(Math.max(...BLOG_POSTS.map(p => new Date(p.lastModified).getTime())))
    : TOP_TOOL_DATE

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

  const esToolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `https://toolsbracker.com/es/${tool.id}`,
    lastModified: TOP_TOOLS.has(tool.id) ? TOP_TOOL_DATE : STABLE_TOOL_DATE,
    changeFrequency: 'weekly' as const,
    priority: TOP_TOOLS.has(tool.id) ? 0.9 : 0.8,
  }))

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `https://toolsbracker.com/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const staticPages: MetadataRoute.Sitemap = [
    { url: 'https://toolsbracker.com/about',            lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/about/shakoor',    lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/contact',          lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/privacy-policy',   lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: 'https://toolsbracker.com/terms-of-service', lastModified: STABLE_TOOL_DATE, changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  return [
    {
      url: 'https://toolsbracker.com',
      lastModified: TOP_TOOL_DATE,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: 'https://toolsbracker.com/es',
      lastModified: TOP_TOOL_DATE,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: 'https://toolsbracker.com/blog',
      lastModified: latestBlogDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...hubPages,
    ...toolPages,
    ...esToolPages,
    ...blogPages,
    ...staticPages,
  ]
}
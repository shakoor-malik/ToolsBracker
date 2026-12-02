import type { MetadataRoute } from 'next'
import { TOOLS, INDEXED_CATEGORY_HUBS, ES_INDEXED_TOOLS, NOINDEX_TOOLS, PT_SLUG_TO_ID } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts'

// pt-BR Phase 1 launch content date (built 2026-12-02).
const PT_LAUNCH_DATE = new Date('2026-12-02')

const TOP_TOOLS = new Set(['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer', 'number-memory'])
const TOP_TOOL_DATE = new Date('2026-06-08')
const STABLE_TOOL_DATE = new Date('2026-03-15')

// Tools with a recent content rewrite — overrides the dates above
const REFRESHED_TOOL_DATES: Record<string, Date> = {
  'reading-speed': new Date('2026-06-10'),
  'mental-age-test': new Date('2026-06-12'),
  'apm-test': new Date('2026-06-14'),
  'spacebar-test': new Date('2026-06-17'),
  'math-speed-test': new Date('2026-06-17'),
  // Depth pass: added unique third sections + cited data (2026-06-21)
  'key-reaction': new Date('2026-06-21'),
  'number-memory': new Date('2026-06-21'),
  'sequence-memory': new Date('2026-06-21'),
  'verbal-memory': new Date('2026-06-21'),
  'right-click-test': new Date('2026-06-21'),
  'double-click-test': new Date('2026-06-21'),
  'whack-a-mole': new Date('2026-06-21'),
  'hearing-test': new Date('2026-06-21'),
  '2048-game': new Date('2026-06-21'),
  'scroll-speed': new Date('2026-06-21'),
  'keyboard-test': new Date('2026-06-21'),
}

function toolLastModified(toolId: string): Date {
  return REFRESHED_TOOL_DATES[toolId] ?? (TOP_TOOLS.has(toolId) ? TOP_TOOL_DATE : STABLE_TOOL_DATE)
}

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Safe calculation for the latest blog post date
  const latestBlogDate = BLOG_POSTS.length > 0
    ? new Date(Math.max(...BLOG_POSTS.map(p => new Date(p.lastModified).getTime())))
    : TOP_TOOL_DATE

  const hubPages: MetadataRoute.Sitemap = INDEXED_CATEGORY_HUBS.map((hub) => ({
    url: `https://toolsbracker.com/${hub.slug}`,
    lastModified: TOP_TOOL_DATE,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const toolPages: MetadataRoute.Sitemap = TOOLS.filter((tool) => !NOINDEX_TOOLS.has(tool.id)).map((tool) => ({
    url: `https://toolsbracker.com/${tool.id}`,
    lastModified: toolLastModified(tool.id),
    changeFrequency: 'weekly' as const,
    priority: TOP_TOOLS.has(tool.id) ? 0.95 : 0.85,
  }))

  // Only Spanish pages with full content are listed; thin ones are noindexed
  const esToolPages: MetadataRoute.Sitemap = TOOLS.filter((tool) => ES_INDEXED_TOOLS.has(tool.id)).map((tool) => ({
    url: `https://toolsbracker.com/es/${tool.id}`,
    lastModified: toolLastModified(tool.id),
    changeFrequency: 'weekly' as const,
    priority: TOP_TOOLS.has(tool.id) ? 0.9 : 0.8,
  }))

  // pt-BR hub + 5 native tool pages (pretty slugs).
  const ptToolPages: MetadataRoute.Sitemap = Object.keys(PT_SLUG_TO_ID).map((slug) => ({
    url: `https://toolsbracker.com/pt/${slug}`,
    lastModified: PT_LAUNCH_DATE,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.filter((post) => !post.noIndex).map((post) => ({
    url: `https://toolsbracker.com/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Paginated blog index pages (/blog/page/2 ...) are intentionally NOT listed in
  // the sitemap (Phase 5). They remain crawlable and carry a self-canonical, but
  // only /blog (page 1) is advertised as the canonical listing entry point.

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
      url: 'https://toolsbracker.com/pt',
      lastModified: PT_LAUNCH_DATE,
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
    ...ptToolPages,
    ...blogPages,
    ...staticPages,
  ]
}
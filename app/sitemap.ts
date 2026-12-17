import type { MetadataRoute } from 'next'
import { TOOLS, INDEXED_CATEGORY_HUBS, ES_INDEXED_TOOLS, NOINDEX_TOOLS } from '@/lib/constants'
import { TOOL_CONTENT_DATES } from '@/lib/tool-content'
import { BLOG_POSTS } from '@/lib/blog-posts'

// Used only to set sitemap priority (not dates). The five flagship tools.
const TOP_TOOLS = new Set(['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer', 'number-memory'])

// Real "last changed" date for each category hub and static page, from git
// history of the file that renders it. No invented dates, no global fallback.
const HUB_DATES: Record<string, string> = {
  click: '2026-12-16',    // intro edited in the Phase 3 CPS-cluster pass
  reaction: '2026-12-16', // intro edited when the 273ms figure was corrected
  keyboard: '2026-05-29',
  memory: '2026-05-29',
}
const STATIC_PAGE_DATES: Record<string, string> = {
  'about': '2026-12-16',            // app/(en)/about/page.tsx — Phase 2 copy edit
  'about/shakoor': '2026-12-16',    // app/(en)/about/shakoor/page.tsx — Phase 2 copy edit
  'contact': '2026-05-29',          // app/(en)/contact/page.tsx
  'privacy-policy': '2026-11-30',   // app/(en)/privacy-policy/page.tsx — Mediavine removal
  'terms-of-service': '2026-05-29', // app/(en)/terms-of-service/page.tsx
}

function toolLastModified(toolId: string): Date {
  const date = TOOL_CONTENT_DATES[toolId]
  if (!date) {
    // Fail the build rather than ship an invented date for a new/renamed tool.
    throw new Error(`sitemap: no TOOL_CONTENT_DATES entry for tool "${toolId}" — add its real content date in lib/tool-content.ts`)
  }
  return new Date(date)
}

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Safe calculation for the latest blog post date
  const latestBlogDate = BLOG_POSTS.length > 0
    ? new Date(Math.max(...BLOG_POSTS.map(p => new Date(p.lastModified).getTime())))
    : new Date('2026-12-16')

  const hubPages: MetadataRoute.Sitemap = INDEXED_CATEGORY_HUBS.map((hub) => ({
    url: `https://toolsbracker.com/${hub.slug}`,
    lastModified: new Date(HUB_DATES[hub.id] ?? '2026-05-29'),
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
    { url: 'https://toolsbracker.com/about',            lastModified: new Date(STATIC_PAGE_DATES['about']),            changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/about/shakoor',    lastModified: new Date(STATIC_PAGE_DATES['about/shakoor']),    changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/contact',          lastModified: new Date(STATIC_PAGE_DATES['contact']),          changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: 'https://toolsbracker.com/privacy-policy',   lastModified: new Date(STATIC_PAGE_DATES['privacy-policy']),   changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: 'https://toolsbracker.com/terms-of-service', lastModified: new Date(STATIC_PAGE_DATES['terms-of-service']), changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  // Homepage is the live catalogue: its honest "last modified" is the most recent
  // content change anywhere on the site, derived so it can never go stale.
  const allDates = [
    ...toolPages.map((p) => p.lastModified as Date),
    ...hubPages.map((p) => p.lastModified as Date),
    ...blogPages.map((p) => p.lastModified as Date),
    ...staticPages.map((p) => p.lastModified as Date),
  ]
  const homeLastModified = new Date(Math.max(...allDates.map((d) => d.getTime())))

  return [
    {
      url: 'https://toolsbracker.com',
      lastModified: homeLastModified,
      changeFrequency: 'daily' as const,
      priority: 1.0,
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
import { BLOG_POSTS } from './blog-posts'
import type { BlogPost } from './blog-posts/types'

// How many posts we aim for per page. The final page absorbs any leftover
// (so it can show up to 2x-1 posts) which guarantees no page ever falls below
// this count — that keeps every paginated URL above the thin-content line.
export const POSTS_PER_PAGE = 12

// Newest first, by publish date. Noindexed posts stay live at their direct URL
// but are kept out of the blog listing, pagination and page count (Phase 2).
export const SORTED_POSTS: BlogPost[] = [...BLOG_POSTS]
  .filter((p) => !p.noIndex)
  .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())

export const TOTAL_BLOG_PAGES = Math.max(1, Math.floor(SORTED_POSTS.length / POSTS_PER_PAGE))

/** Posts for a 1-indexed page. The last page includes the remainder. */
export function getPostsForPage(page: number): BlogPost[] {
  const safePage = Math.min(Math.max(1, page), TOTAL_BLOG_PAGES)
  const start = (safePage - 1) * POSTS_PER_PAGE
  const end = safePage === TOTAL_BLOG_PAGES ? SORTED_POSTS.length : start + POSTS_PER_PAGE
  return SORTED_POSTS.slice(start, end)
}

/** Canonical path for a given page. Page 1 lives at /blog. */
export function blogPagePath(page: number): string {
  return page <= 1 ? '/blog' : `/blog/page/${page}`
}

import Link from 'next/link'
import { INDEXED_CATEGORY_HUBS } from '@/lib/constants'
import { getPostsForPage, TOTAL_BLOG_PAGES, SORTED_POSTS } from '@/lib/blog-pagination'
import BlogCard from '@/components/ui/BlogCard'
import BlogPagination from '@/components/ui/BlogPagination'

export default function BlogListing({ page }: { page: number }) {
  const posts = getPostsForPage(page)
  const isFirst = page <= 1

  return (
    <main className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-12">
        {/* Header */}
        <div className="mb-10 max-w-[760px]">
          <h1 className="rd-h1 text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            {isFirst ? 'Blog' : `Blog — Page ${page}`}
          </h1>
          {isFirst ? (
            <p className="text-[#4a5568] text-lg leading-relaxed">
              Benchmarks, guides, and real data for gamers. We dig into reaction time by age, typing speed averages,
              clicking techniques, memory scores, and what your numbers actually mean against everyone else. Every
              guide is paired with a free test so you can check where you land in seconds.
            </p>
          ) : (
            <p className="text-[#4a5568] text-lg leading-relaxed">
              More benchmarks and guides from ToolsBracker. Page {page} of {TOTAL_BLOG_PAGES}, continuing through our
              full library of {SORTED_POSTS.length} articles on reaction time, clicking, typing, memory, vision, and
              audio tests.
            </p>
          )}
        </div>

        {/* Grid: 3 per row on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {/* Pagination */}
        <BlogPagination currentPage={page} totalPages={TOTAL_BLOG_PAGES} />

        {/* Evergreen topic block — keeps every paginated URL above the thin-content line and adds internal links */}
        <section className="mt-16 pt-10 border-t border-[#e2e8f0]">
          <h2 className="rd-h2 text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Browse Tests by Topic
          </h2>
          <p className="text-[#4a5568] leading-relaxed mb-5 max-w-[760px]">
            Every article on this blog is built around a free, browser-based test you can take right now, no signup and
            no download. If you would rather jump straight to a tool, pick a category below. Each hub collects the
            related tests in one place, from click speed and reaction time to memory, vision, and audio.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {INDEXED_CATEGORY_HUBS.map((hub) => (
              <Link
                key={hub.id}
                href={`/${hub.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-[#e2e8f0] text-[#4a5568] hover:border-[#667eea] hover:text-[#667eea] transition-colors bg-white"
              >
                <span aria-hidden="true">{hub.emoji}</span>
                {hub.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

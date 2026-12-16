import Image from 'next/image'
import Link from 'next/link'
import { BLOG_POSTS } from '@/lib/blog-posts'

export default function BlogPreview() {
  const posts = [...BLOG_POSTS]
    .filter((p) => !p.noIndex)
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, 3)

  if (posts.length === 0) return null

  return (
    <section className="py-16 bg-[#f8f9ff]" id="blog">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2
              className="font-bold text-[28px] text-[#1a1a2e]"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Latest from the Blog
            </h2>
            <p className="text-[#4a5568] mt-1 text-sm">Guides, benchmarks, and gaming data.</p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#667eea] hover:underline flex-shrink-0"
          >
            View All Posts
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 6h8M6 2l4 4-4 4" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden hover:border-[#667eea] hover:shadow-[0_4px_20px_rgba(102,126,234,0.1)] transition-all group"
            >
              {post.coverImage ? (
                <div className="relative w-full aspect-video overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1300px) 50vw, 430px"
                  />
                </div>
              ) : (
                <div className="w-full aspect-video bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                  <span
                    className="text-5xl font-bold text-white/30"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {post.title.charAt(0)}
                  </span>
                </div>
              )}

              <div className="p-5">
                <h3
                  className="font-bold text-[#1a1a2e] group-hover:text-[#667eea] transition-colors leading-snug mb-3"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {post.title}
                </h3>
                <div className="flex items-center justify-between">
                  <time className="text-xs text-[#4a5568]" dateTime={post.publishDate}>
                    {new Date(post.publishDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <span className="text-xs font-semibold text-[#667eea] flex items-center gap-1">
                    Read More
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M2 6h8M6 2l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:hidden text-center">
          <Link href="/blog" className="text-sm font-semibold text-[#667eea] hover:underline">
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  )
}

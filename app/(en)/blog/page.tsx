import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BLOG_POSTS } from '@/lib/blog-posts'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Blog — Reaction Time, Typing Speed & Gaming Benchmarks',
  description: 'Guides and benchmarks for gamers — reaction time by age, typing speed averages, clicking techniques, and more. Free tests on ToolsBracker.',
  alternates: {
    canonical: 'https://toolsbracker.com/blog',
  },
}

export default function BlogIndexPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="max-w-[860px] mx-auto px-6 md:px-8 py-12">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Blog
            </h1>
            <p className="text-[#4a5568] text-lg">
              Benchmarks, guides, and data for gamers. Reaction time, typing speed, clicking techniques, and more.
            </p>
          </div>

          <div className="space-y-5">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden hover:border-[#667eea] hover:shadow-[0_4px_20px_rgba(102,126,234,0.1)] transition-all group"
              >
                {/* Thumbnail */}
                {post.coverImage ? (
                  <div className="relative w-full aspect-video overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 860px) 100vw, 860px"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-video bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                    <span className="text-5xl font-bold text-white/30" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      {post.title.charAt(0)}
                    </span>
                  </div>
                )}

                {/* Text */}
                <div className="p-6">
                  <h2 className="text-lg font-bold text-[#1a1a2e] group-hover:text-[#667eea] transition-colors mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#4a5568] leading-relaxed mb-4">{post.metaDescription}</p>
                  <div className="flex items-center justify-between">
                    <time className="text-xs text-[#4a5568]" dateTime={post.publishDate}>
                      {new Date(post.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                    <span className="text-xs font-semibold text-[#667eea] flex items-center gap-1">
                      Read
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 6h8M6 2l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '@/lib/blog-posts/types'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden hover:border-[#667eea] hover:shadow-[0_4px_20px_rgba(102,126,234,0.1)] transition-all group h-full"
    >
      {/* Thumbnail */}
      {post.coverImage ? (
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt || post.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 360px"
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
      <div className="flex flex-col flex-1 p-6">
        <h2 className="text-xl font-bold text-[#1a1a2e] group-hover:text-[#667eea] transition-colors mb-2.5 leading-snug" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          {post.title}
        </h2>
        <p className="text-[15px] text-[#4a5568] leading-relaxed mb-4 line-clamp-3">{post.metaDescription}</p>
        <div className="flex items-center justify-between mt-auto pt-1">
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
  )
}

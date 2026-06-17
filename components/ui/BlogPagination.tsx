import Link from 'next/link'
import { blogPagePath } from '@/lib/blog-pagination'

export default function BlogPagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const prev = currentPage > 1 ? currentPage - 1 : null
  const next = currentPage < totalPages ? currentPage + 1 : null

  const arrowClass =
    'flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold border border-[#e2e8f0] text-[#4a5568] hover:border-[#667eea] hover:text-[#667eea] transition-colors'

  return (
    <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Blog pagination">
      {prev ? (
        <Link href={blogPagePath(prev)} className={arrowClass} rel="prev">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 6H2M6 2L2 6l4 4" /></svg>
          Prev
        </Link>
      ) : (
        <span className={`${arrowClass} opacity-40 cursor-default`} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 6H2M6 2L2 6l4 4" /></svg>
          Prev
        </span>
      )}

      <div className="flex items-center gap-1.5 mx-1">
        {pages.map((p) =>
          p === currentPage ? (
            <span
              key={p}
              aria-current="page"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#667eea] to-[#764ba2] shadow-[0_4px_14px_rgba(102,126,234,0.35)]"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={blogPagePath(p)}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-sm font-semibold border border-[#e2e8f0] text-[#4a5568] hover:border-[#667eea] hover:text-[#667eea] transition-colors"
            >
              {p}
            </Link>
          )
        )}
      </div>

      {next ? (
        <Link href={blogPagePath(next)} className={arrowClass} rel="next">
          Next
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6h8M6 2l4 4-4 4" /></svg>
        </Link>
      ) : (
        <span className={`${arrowClass} opacity-40 cursor-default`} aria-hidden="true">
          Next
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6h8M6 2l4 4-4 4" /></svg>
        </span>
      )}
    </nav>
  )
}

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import BlogListing from '@/components/ui/BlogListing'
import { TOTAL_BLOG_PAGES } from '@/lib/blog-pagination'

// Pre-render pages 2..N at build time. Page 1 lives at /blog.
export function generateStaticParams() {
  return Array.from({ length: Math.max(0, TOTAL_BLOG_PAGES - 1) }, (_, i) => ({
    page: String(i + 2),
  }))
}

function parsePage(value: string): number | null {
  if (!/^\d+$/.test(value)) return null
  const n = Number(value)
  if (n < 2 || n > TOTAL_BLOG_PAGES) return null
  return n
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params
  const n = parsePage(page)
  if (!n) return {}
  return {
    title: `Blog (Page ${n}) — Gaming Benchmarks & Guides`,
    description: `Page ${n} of the ToolsBracker blog: more reaction time, typing speed, clicking, and memory benchmarks, each paired with a free test.`,
    alternates: {
      canonical: `https://toolsbracker.com/blog/page/${n}`,
    },
  }
}

export default async function BlogPaginatedPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params
  const n = parsePage(page)
  if (!n) notFound()

  return (
    <>
      <Header />
      <BlogListing page={n} />
      <Footer />
    </>
  )
}

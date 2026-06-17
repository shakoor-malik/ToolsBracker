import type { Metadata } from 'next'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import BlogListing from '@/components/ui/BlogListing'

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
      <BlogListing page={1} />
      <Footer />
    </>
  )
}

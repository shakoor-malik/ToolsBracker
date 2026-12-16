import type { Metadata } from 'next'
import Header from '@/components/ui/Header'
import Hero from '@/components/ui/Hero'
import Features from '@/components/ui/Features'
import FAQ from '@/components/ui/FAQ'
import Footer from '@/components/ui/Footer'
import BlogPreview from '@/components/ui/BlogPreview'
import ToolsGrid from '@/components/ui/ToolsGrid'
import { TOOLS, NOINDEX_TOOLS } from '@/lib/constants'
import { HOMEPAGE_FAQS } from '@/lib/homepage-faqs'

// Only list tools that are actually indexable; the noindexed games stay live
// for direct visitors but must not be promoted in structured data.
const LISTED_TOOLS = TOOLS.filter((tool) => !NOINDEX_TOOLS.has(tool.id))

export const metadata: Metadata = {
  title: 'Free CPS Test, Reaction Time Test & 33 Gaming Tools',
  description: 'Test your reaction time, CPS, typing speed, aim, and color vision for free. 33 gaming benchmark tools, instant results, no signup needed. How fast are you?',
  alternates: {
    canonical: 'https://toolsbracker.com',
    languages: {
      'en': 'https://toolsbracker.com',
      'es': 'https://toolsbracker.com/es',
      'x-default': 'https://toolsbracker.com',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://toolsbracker.com',
    title: 'ToolsBracker — Free Gaming Benchmark Tools',
    description: 'Test your reaction time, CPS, typing speed, aim, and color vision for free. 33 gaming benchmark tools, instant results, no signup needed. How fast are you?',
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'ToolsBracker',
  url: 'https://toolsbracker.com',
  description: '33 free browser-based gaming benchmark tools. Test your CPS, reaction time, typing speed, aim, color vision, and more. No signup, no download.',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Web Browser',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'CPS Test',
    'Reaction Time Test',
    'Typing Speed Test',
    'Aim Trainer',
    'Color Blind Test',
    'Hearing Age Test',
    'Memory Test',
    'Click Speed Test',
  ],
}

// Organization and WebSite schema live in the root layout (single @graph) —
// do not redefine them here.
const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ToolsBracker — All Free Online Tests',
  url: 'https://toolsbracker.com',
  numberOfItems: LISTED_TOOLS.length,
  itemListElement: LISTED_TOOLS.map((tool, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: tool.name,
    url: `https://toolsbracker.com/${tool.id}`,
    description: tool.desc,
  })),
}

// Built from the same source as the visible FAQ so the structured data matches
// the on-page text exactly.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <Header />
      <main>
        <Hero />
        <ToolsGrid />
        <Features />
        <BlogPreview />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

import type { Metadata } from 'next'
import Header from '@/components/ui/Header'
import Hero from '@/components/ui/Hero'
import Features from '@/components/ui/Features'
import FAQ from '@/components/ui/FAQ'
import Footer from '@/components/ui/Footer'
import BlogPreview from '@/components/ui/BlogPreview'
import ToolsGrid from '@/components/ui/ToolsGrid'
import { TOOLS } from '@/lib/constants'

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
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '100',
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

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ToolsBracker',
  url: 'https://toolsbracker.com',
  logo: 'https://toolsbracker.com/favicon-512x512.png',
  description: 'Free browser-based gaming tools for click speed, reaction time, typing, memory, and more. 33+ tests, no signup.',
  sameAs: [
    'https://web.facebook.com/profile.php?id=61589408786057',
    'https://x.com/toolsbracker',
    'https://www.instagram.com/toolsbracker/',
    'https://www.pinterest.com/toolsbracker/',
    'https://github.com/shakoor-malik/ToolsBracker',
  ],
}

const webSiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ToolsBracker',
  url: 'https://toolsbracker.com',
  description: '33 free browser-based gaming benchmark tools. Test your CPS, reaction time, typing speed, aim, color vision, and more. No signup, no download.',
}

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ToolsBracker — All Free Online Tests',
  url: 'https://toolsbracker.com',
  numberOfItems: TOOLS.length,
  itemListElement: TOOLS.map((tool, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: tool.name,
    url: `https://toolsbracker.com/${tool.id}`,
    description: tool.desc,
  })),
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a CPS test?', acceptedAnswer: { '@type': 'Answer', text: 'A CPS (Clicks Per Second) test measures how many times you can click your mouse button within a set time period.' } },
    { '@type': 'Question', name: 'Are these tools free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, all 33 tools on ToolsBracker are completely free to use forever.' } },
    { '@type': 'Question', name: 'Do I need to create an account?', acceptedAnswer: { '@type': 'Answer', text: 'No account is required. Open the page, click a tool, and start testing immediately.' } },
  ],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }} />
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

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { TOOLS, CATEGORY_HUB_MAP, ES_INDEXED_TOOLS, NOINDEX_TOOLS } from '@/lib/constants'
import { TOOL_CONTENT } from '@/lib/tool-content'
import { stripMarkdownLinks } from '@/lib/utils'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import ToolPageClient from '@/components/tools/ToolPageClient'
import ToolContentBlock, { parseInlineLinks } from '@/components/ui/ToolContentBlock'

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({ tool: tool.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>
}): Promise<Metadata> {
  const { tool: toolId } = await params
  const tool = TOOLS.find((t) => t.id === toolId)
  if (!tool) return {}

  const content = TOOL_CONTENT[toolId]
  const title = content?.pageTitle ?? `${tool.name} - Free Online Test`
  const description = content?.metaDescription ?? tool.desc

  return {
    title,
    description,
    keywords: tool.keywords,
    // Off-niche games: kept live for users but noindex, follow (Phase 2)
    ...(NOINDEX_TOOLS.has(toolId) && { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `https://toolsbracker.com/${toolId}`,
      languages: {
        'en': `https://toolsbracker.com/${toolId}`,
        // only point hreflang at Spanish pages that are actually indexable
        ...(ES_INDEXED_TOOLS.has(toolId) ? { 'es': `https://toolsbracker.com/es/${toolId}` } : {}),
        'x-default': `https://toolsbracker.com/${toolId}`,
      },
    },
    openGraph: {
      type: 'website',
      url: `https://toolsbracker.com/${toolId}`,
      title,
      description,
      siteName: 'ToolsBracker',
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ tool: string }>
}) {
  const { tool: toolId } = await params
  const tool = TOOLS.find((t) => t.id === toolId)
  if (!tool) notFound()

  const content = TOOL_CONTENT[toolId]

  const hub = CATEGORY_HUB_MAP[tool.category]
  const applicationCategory =
    tool.category === 'vision' || tool.category === 'audio'
      ? 'UtilitiesApplication'
      : 'GameApplication'

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    url: `https://toolsbracker.com/${toolId}`,
    description: content?.metaDescription ?? tool.desc,
    applicationCategory,
    operatingSystem: 'Windows, macOS, Android, iOS',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    isPartOf: { '@type': 'WebSite', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
    author: { '@type': 'Organization', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ToolsBracker', item: 'https://toolsbracker.com' },
      ...(hub ? [{ '@type': 'ListItem', position: 2, name: hub.label, item: `https://toolsbracker.com/${hub.slug}` }] : []),
      { '@type': 'ListItem', position: hub ? 3 : 2, name: tool.name, item: `https://toolsbracker.com/${toolId}` },
    ],
  }

  const howToJsonLd = content
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `How to use the ${tool.name}`,
        description: stripMarkdownLinks(content.whatIs),
        step: content.howTo.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: stripMarkdownLinks(step),
        })),
      }
    : null

  const faqJsonLd = content?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: stripMarkdownLinks(faq.a) },
        })),
      }
    : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {howToJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      )}
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <Header />
      <main>
        {/* Breadcrumb */}
        <nav className="max-w-[860px] mx-auto px-6 md:px-8 pt-6 pb-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-[#718096] flex-wrap">
            <li>
              <Link href="/" className="hover:text-[#667eea] transition-colors">
                ToolsBracker
              </Link>
            </li>
            {hub && (
              <>
                <li aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 2l4 4-4 4" />
                  </svg>
                </li>
                <li>
                  <Link href={`/${hub.slug}`} className="hover:text-[#667eea] transition-colors">
                    {hub.label}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" />
              </svg>
            </li>
            <li className="text-[#1a1a2e] font-medium" aria-current="page">
              {tool.name}
            </li>
          </ol>
        </nav>

        <ToolPageClient tool={tool} h1={content?.h1} intro={content ? parseInlineLinks(content.whatIs) : undefined} />

        {content && <ToolContentBlock tool={tool} content={content} />}
      </main>
      <Footer />
    </>
  )
}

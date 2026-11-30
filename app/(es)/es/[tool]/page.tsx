import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { TOOLS, ES_INDEXED_TOOLS } from '@/lib/constants'
import { TOOL_CONTENT_ES, TOOL_DESCS_ES } from '@/lib/tool-content-es'
import { TOOL_CONTENT } from '@/lib/tool-content'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import ToolPageClient from '@/components/tools/ToolPageClient'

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

  const content = TOOL_CONTENT_ES[toolId]
  const fallback = TOOL_CONTENT[toolId]
  const title = content?.pageTitle ?? fallback?.pageTitle ?? `${tool.name} - Prueba Gratuita Online`
  const description = content?.metaDescription ?? fallback?.metaDescription ?? tool.desc

  return {
    title,
    description,
    // Thin summary translations stay out of the index until they match the
    // English content depth (AdSense low-value-content mitigation)
    robots: ES_INDEXED_TOOLS.has(toolId) ? undefined : { index: false, follow: true },
    alternates: {
      canonical: `https://toolsbracker.com/es/${toolId}`,
      languages: {
        'en': `https://toolsbracker.com/${toolId}`,
        // Only advertise the es alternate for indexable Spanish pages, so the
        // thin noindexed /es tool pages are not part of any hreflang cluster.
        ...(ES_INDEXED_TOOLS.has(toolId) ? { 'es': `https://toolsbracker.com/es/${toolId}` } : {}),
        'x-default': `https://toolsbracker.com/${toolId}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      url: `https://toolsbracker.com/es/${toolId}`,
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

export default async function SpanishToolPage({
  params,
}: {
  params: Promise<{ tool: string }>
}) {
  const { tool: toolId } = await params
  const tool = TOOLS.find((t) => t.id === toolId)
  if (!tool) notFound()

  const content = TOOL_CONTENT_ES[toolId]

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: content?.h1 ?? tool.name,
    url: `https://toolsbracker.com/es/${toolId}`,
    description: content?.metaDescription ?? tool.desc,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Windows, macOS, Android, iOS',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    inLanguage: 'es',
    isPartOf: { '@type': 'WebSite', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ToolsBracker', item: 'https://toolsbracker.com' },
      { '@type': 'ListItem', position: 2, name: 'Español', item: 'https://toolsbracker.com/es' },
      { '@type': 'ListItem', position: 3, name: content?.h1 ?? tool.name, item: `https://toolsbracker.com/es/${toolId}` },
    ],
  }

  const howToJsonLd = content
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `Cómo usar ${content.h1 ?? tool.name}`,
        description: content.whatIs,
        inLanguage: 'es',
        step: content.howTo.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: step,
        })),
      }
    : null

  const faqJsonLd = content?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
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

      <Header locale="es" />
      <main>
        {/* Breadcrumb */}
        <nav className="max-w-[860px] mx-auto px-6 md:px-8 pt-6 pb-2" aria-label="Ruta de navegación">
          <ol className="flex items-center gap-2 text-sm text-[#718096] flex-wrap">
            <li>
              <Link href="/" className="hover:text-[#667eea] transition-colors">
                ToolsBracker
              </Link>
            </li>
            <li aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" />
              </svg>
            </li>
            <li>
              <Link href="/es" className="hover:text-[#667eea] transition-colors">
                Español
              </Link>
            </li>
            <li aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" />
              </svg>
            </li>
            <li className="text-[#1a1a2e] font-medium" aria-current="page">
              {content?.h1 ?? tool.name}
            </li>
          </ol>
        </nav>

        {/* Language switcher notice */}
        <div className="max-w-[860px] mx-auto px-6 md:px-8 pb-2">
          <Link
            href={`/${toolId}`}
            className="inline-flex items-center gap-1.5 text-xs text-[#667eea] hover:text-[#764ba2] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            View in English
          </Link>
        </div>

        <ToolPageClient tool={tool} h1={content?.h1} desc={TOOL_DESCS_ES[toolId]} intro={content?.whatIs} locale="es" />

        {/* Spanish content block */}
        {content && (
          <div className="max-w-[860px] mx-auto px-6 md:px-8 py-10 space-y-10">
            {content.howTo && content.howTo.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Cómo se usa
                </h2>
                <ol className="space-y-2">
                  {content.howTo.map((step, i) => (
                    <li key={i} className="flex gap-3 text-[#4a5568]">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#667eea] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {content.goodScore && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  ¿Qué puntuación es buena?
                </h2>
                <p className="text-[#4a5568] leading-relaxed">{content.goodScore}</p>
              </section>
            )}

            {content.tips && content.tips.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Consejos para mejorar
                </h2>
                <ul className="space-y-2">
                  {content.tips.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-[#4a5568]">
                      <span className="flex-shrink-0 text-[#667eea] mt-1" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm3.25 5.5L7.5 10.25 4.75 7.5l1.06-1.06 1.69 1.69 2.69-2.69L10.25 6.5z"/>
                        </svg>
                      </span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {content.faqs && content.faqs.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Preguntas frecuentes
                </h2>
                <div className="space-y-5">
                  {content.faqs.map((faq, i) => (
                    <div key={i} className="border-b border-[#e2e8f0] pb-5 last:border-0">
                      <h3 className="font-semibold text-[#1a1a2e] mb-2">{faq.q}</h3>
                      <p className="text-[#4a5568] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
      <Footer locale="es" />
    </>
  )
}

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { TOOLS, PT_SLUG_TO_ID, PT_ID_TO_SLUG } from '@/lib/constants'
import { TOOL_CONTENT_PT, TOOL_DESCS_PT } from '@/lib/tool-content-pt'
import { CPS, WPM, REACTION_TIME } from '@/lib/stats'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import ToolPageClient from '@/components/tools/ToolPageClient'

export async function generateStaticParams() {
  return Object.keys(PT_SLUG_TO_ID).map((slug) => ({ slug }))
}

const nf = new Intl.NumberFormat('pt-BR')
const nf2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const toolId = PT_SLUG_TO_ID[slug]
  const tool = toolId ? TOOLS.find((t) => t.id === toolId) : undefined
  if (!tool) return {}

  const content = TOOL_CONTENT_PT[toolId]
  const title = content?.pageTitle ?? content?.h1 ?? tool.name
  const description = content?.metaDescription ?? TOOL_DESCS_PT[toolId] ?? tool.desc

  return {
    title,
    description,
    alternates: {
      canonical: `https://toolsbracker.com/pt/${slug}`,
      languages: {
        'en': `https://toolsbracker.com/${toolId}`,
        'pt-BR': `https://toolsbracker.com/pt/${slug}`,
        'x-default': `https://toolsbracker.com/${toolId}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url: `https://toolsbracker.com/pt/${slug}`,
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

// Results table built straight from lib/stats.ts so every number on the page
// matches the single source of truth. Only tools with sourced numbers get a
// table; aim and spacebar have no citable tiers, so they render nothing.
function ResultsTable({ toolId }: { toolId: string }) {
  let caption = ''
  let headers: [string, string] = ['', '']
  let rows: [string, string][] = []
  let note = ''

  if (toolId === 'cps-test') {
    caption = 'Tabela de resultados de CPS'
    headers = ['Nível', 'Cliques por segundo']
    rows = [
      ['Jogador casual', `${CPS.casualMin} a ${CPS.casualMax}`],
      ['Competitivo (Minecraft PvP)', `${CPS.competitiveMin} a ${CPS.competitiveMax}`],
      ['Recorde mundial (Guinness)', `${nf2.format(CPS.guinnessRecordCps)}`],
    ]
    note = `Recorde de ${nf.format(CPS.guinnessRecordClicks)} cliques em 60 segundos por ${CPS.guinnessRecordHolder}, reconhecido pelo Guinness.`
  } else if (toolId === 'reaction-time') {
    caption = 'Tabela de tempos de reação'
    headers = ['Classificação', 'Tempo']
    const tiers = REACTION_TIME.tiers
    let prev = 0
    rows = tiers.map((t) => {
      const labelPt = ({
        'Elite': 'Elite',
        'Pro level': 'Nível pro',
        'Good': 'Bom',
        'Average': 'Médio',
        'Below average': 'Abaixo da média',
        'Slow': 'Lento',
      } as Record<string, string>)[t.label] ?? t.label
      let range: string
      if (t.maxExclusive === null) {
        range = `${prev} ms ou mais`
      } else if (prev === 0) {
        range = `abaixo de ${t.maxExclusive} ms`
      } else {
        range = `${prev} a ${t.maxExclusive - 1} ms`
      }
      prev = t.maxExclusive ?? prev
      return [labelPt, range] as [string, string]
    })
    note = `A mediana humana é de ${REACTION_TIME.medianMs} ms em mais de 81 milhões de testes.`
  } else if (toolId === 'typing-speed') {
    caption = 'Tabela de velocidade de digitação'
    headers = ['Nível', 'Palavras por minuto (PPM)']
    rows = [
      ['Média', `${WPM.average}`],
      ['Rápido', `${WPM.fast}`],
      ['Profissional', `${WPM.pro}`],
      ['Recorde verificado', `${nf2.format(WPM.verifiedRecord)}`],
    ]
    note = `Recorde de ${nf2.format(WPM.verifiedRecord)} PPM por ${WPM.recordHolder} no ${WPM.recordPlatform}.`
  } else {
    return null
  }

  return (
    <section>
      <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
        Tabela de resultados
      </h2>
      <div className="rounded-2xl border border-[#e2e8f0] overflow-hidden">
        <table className="w-full text-sm" aria-label={caption}>
          <thead>
            <tr className="bg-[#f8f9ff] text-[#4a5568] text-xs uppercase tracking-wide">
              <th className="py-2.5 px-4 text-left font-semibold">{headers[0]}</th>
              <th className="py-2.5 px-4 text-right font-semibold">{headers[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-[#f0f4ff]">
                <td className="py-2.5 px-4 text-[#1a1a2e] font-medium">{r[0]}</td>
                <td className="py-2.5 px-4 text-right text-[#667eea] font-bold">{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="text-xs text-[#718096] mt-2">{note}</p>}
    </section>
  )
}

export default async function PortugueseToolPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const toolId = PT_SLUG_TO_ID[slug]
  const tool = toolId ? TOOLS.find((t) => t.id === toolId) : undefined
  if (!tool) notFound()

  const content = TOOL_CONTENT_PT[toolId]

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: content?.h1 ?? tool.name,
    url: `https://toolsbracker.com/pt/${slug}`,
    description: content?.metaDescription ?? tool.desc,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Windows, macOS, Android, iOS',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ToolsBracker', item: 'https://toolsbracker.com' },
      { '@type': 'ListItem', position: 2, name: 'Português', item: 'https://toolsbracker.com/pt' },
      { '@type': 'ListItem', position: 3, name: content?.h1 ?? tool.name, item: `https://toolsbracker.com/pt/${slug}` },
    ],
  }

  const faqJsonLd = content?.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'pt-BR',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null

  const related = (content?.relatedTools ?? [])
    .filter((id) => PT_ID_TO_SLUG[id])
    .map((id) => ({ slug: PT_ID_TO_SLUG[id], name: TOOL_CONTENT_PT[id]?.h1 ?? id }))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <Header locale="pt" />
      <main>
        {/* Breadcrumb */}
        <nav className="max-w-[860px] mx-auto px-6 md:px-8 pt-6 pb-2" aria-label="Trilha de navegação">
          <ol className="flex items-center gap-2 text-sm text-[#718096] flex-wrap">
            <li>
              <Link href="/pt" className="hover:text-[#667eea] transition-colors">
                ToolsBracker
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

        {/* Language note */}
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

        <ToolPageClient
          tool={tool}
          h1={content?.h1}
          desc={TOOL_DESCS_PT[toolId]}
          intro={content?.whatIs}
          locale="pt"
        />

        {/* Portuguese content block */}
        {content && (
          <div className="max-w-[860px] mx-auto px-6 md:px-8 py-10 space-y-10">
            <ResultsTable toolId={toolId} />

            {content.howTo && content.howTo.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Como funciona o teste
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
                  Qual é um bom resultado?
                </h2>
                <p className="text-[#4a5568] leading-relaxed">{content.goodScore}</p>
              </section>
            )}

            {content.tips && content.tips.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Como melhorar
                </h2>
                <ul className="space-y-2">
                  {content.tips.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-[#4a5568]">
                      <span className="flex-shrink-0 text-[#667eea] mt-1" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm3.25 5.5L7.5 10.25 4.75 7.5l1.06-1.06 1.69 1.69 2.69-2.69L10.25 6.5z" />
                        </svg>
                      </span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {content.sections?.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {sec.heading}
                </h2>
                {sec.paragraphs?.map((p, i) => (
                  <p key={i} className="text-[#4a5568] leading-relaxed mb-3 last:mb-0">{p}</p>
                ))}
              </section>
            ))}

            {content.faqs && content.faqs.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Perguntas frequentes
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

            {related.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Outros testes
                </h2>
                <div className="flex flex-wrap gap-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/pt/${r.slug}`}
                      className="px-4 py-2 rounded-xl bg-[#f0f4ff] text-[#4338ca] text-sm font-semibold hover:bg-[#e0e7ff] transition-colors"
                    >
                      {r.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Author byline */}
            <section className="pt-4 border-t border-[#e2e8f0] text-sm text-[#718096]">
              <p>
                Por{' '}
                <Link href="/about/shakoor" className="text-[#667eea] font-semibold hover:text-[#764ba2] transition-colors">
                  Abdul Shakoor
                </Link>
                . {content.authorNote}
              </p>
            </section>

            {/* [SUA PONTUAÇÃO AQUI] — renders only when the owner fills ownerScore */}
            {content.ownerScore && content.ownerScore.trim() !== '' && (
              <section className="rounded-2xl border border-[#667eea]/30 bg-[#f0f4ff] p-5">
                <p className="text-sm font-semibold text-[#4338ca]">Meu resultado</p>
                <p className="text-[#4a5568] text-sm mt-1">{content.ownerScore}</p>
              </section>
            )}
          </div>
        )}
      </main>
      <Footer locale="pt" />
    </>
  )
}

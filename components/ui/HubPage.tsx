import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import ToolCard from '@/components/ui/ToolCard'
import { TOOLS, CATEGORY_HUB_MAP, NOINDEX_TOOLS } from '@/lib/constants'

interface Props {
  categoryId: string
}

export default function HubPage({ categoryId }: Props) {
  const hub = CATEGORY_HUB_MAP[categoryId]
  if (!hub) return null

  // Never promote a noindexed tool from a hub (incl. indexed hubs like reaction
  // and memory, which must not card-link whack-a-mole or mental-age-test).
  const tools = TOOLS.filter((t) => t.category === categoryId && !NOINDEX_TOOLS.has(t.id))
  const appCategory = categoryId === 'vision' || categoryId === 'audio' ? 'UtilitiesApplication' : 'GameApplication'

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.h1,
    url: `https://toolsbracker.com/${hub.slug}`,
    description: hub.metaDescription,
    hasPart: tools.map((t) => ({
      '@type': 'SoftwareApplication',
      name: t.name,
      url: `https://toolsbracker.com/${t.id}`,
      applicationCategory: appCategory,
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ToolsBracker', item: 'https://toolsbracker.com' },
      { '@type': 'ListItem', position: 2, name: hub.label, item: `https://toolsbracker.com/${hub.slug}` },
    ],
  }

  // Split intro paragraphs (separated by \n\n)
  const paragraphs = hub.intro.split('\n\n')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Header />
      <main>
        {/* Breadcrumb */}
        <nav className="max-w-[1300px] mx-auto px-6 md:px-8 pt-6 pb-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-[#4a5568]">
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
            <li className="text-[#1a1a2e] font-medium" aria-current="page">
              {hub.label}
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="max-w-[1300px] mx-auto px-6 md:px-8 pt-8 pb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl" aria-hidden="true">{hub.emoji}</span>
            <h1
              className="rd-h1 font-extrabold text-[2rem] md:text-[2.4rem] leading-tight text-[#1a1a2e]"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {hub.h1}
            </h1>
          </div>

          <div className="rd-prose max-w-[820px] space-y-4">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-[#4a5568] leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {/* Stats strip */}
          <div className="mt-6 inline-flex items-center gap-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl px-5 py-3 text-sm text-[#4a5568]">
            <span className="font-bold text-[#667eea] text-base">{tools.length}</span>
            <span>free tools in this category</span>
            <span className="text-[#cbd5e0]">·</span>
            <span>No signup · Works in browser</span>
          </div>
        </section>

        {/* Tool grid */}
        <section className="max-w-[1300px] mx-auto px-6 md:px-8 pb-20">
          <h2
            className="rd-h2 font-bold text-[20px] text-[#1a1a2e] mb-6"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            All {hub.label}
          </h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} index={TOOLS.indexOf(tool)} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Tool } from '@/lib/types'
import type { ToolContent } from '@/lib/types'
import { TOOLS, NOINDEX_TOOLS } from '@/lib/constants'
import AChampsTipBox from '@/components/ui/AChampsTipBox'

interface Props {
  tool: Tool
  content: ToolContent
}

export function parseInlineLinks(text: string): ReactNode {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    const [, linkText, href] = match
    parts.push(
      href.startsWith('http')
        ? <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">{linkText}</a>
        : <Link key={match.index} href={href} className="text-[#667eea] hover:underline">{linkText}</Link>
    )
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts.length === 0 ? text : parts.length === 1 ? parts[0] : <>{parts}</>
}

export default function ToolContentBlock({ tool, content }: Props) {
  // Never promote a noindexed tool from an indexable page's "Also Try" block.
  const relatedToolObjects = content.relatedTools
    ?.filter(id => !NOINDEX_TOOLS.has(id))
    .map(id => TOOLS.find(t => t.id === id))
    .filter(Boolean) as Tool[] | undefined

  return (
    <div className="rd-prose max-w-[860px] mx-auto px-6 md:px-8 pb-20 space-y-10">

      {/* whatIs renders above the tool widget via ToolPageClient intro */}

      {/* How to use */}
      <section>
        <h2 className="font-bold text-[22px] text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          How to Use
        </h2>
        <ol className="space-y-2.5">
          {content.howTo.map((step, i) => (
            <li key={i} className="flex gap-3 text-[15px] text-[#4a5568] leading-relaxed">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#f0f4ff] border border-[#667eea]/20 text-[#667eea] text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* Long-form pillar sections */}
      {content.sections?.map((section, i) => (
        <section key={i}>
          <h2 className="font-bold text-[22px] text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            {section.heading}
          </h2>
          {section.paragraphs?.map((p, j) => (
            <p key={j} className="text-[15px] text-[#4a5568] leading-relaxed mb-3 last:mb-0">
              {parseInlineLinks(p)}
            </p>
          ))}
          {section.table && (
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-[14px] border-collapse">
                {section.table.caption && (
                  <caption className="caption-top text-left text-[13px] text-[#718096] mb-2">
                    {section.table.caption}
                  </caption>
                )}
                <thead>
                  <tr>
                    {section.table.headers.map((h, k) => (
                      <th key={k} className="text-left px-4 py-2.5 bg-[#f8f9ff] border border-[#e2e8f0] font-semibold text-[#1a1a2e]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, k) => (
                    <tr key={k}>
                      {row.map((cell, l) => (
                        <td key={l} className="px-4 py-2.5 border border-[#e2e8f0] text-[#4a5568]">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.note && (
            <p className="text-[13px] text-[#718096] mt-3 leading-relaxed">{parseInlineLinks(section.note)}</p>
          )}
        </section>
      ))}

      {/* Score guide + Tips — 2 col on desktop */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Good score */}
        <section className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="font-bold text-[18px] text-[#1a1a2e] mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            What is a Good Score?
          </h2>
          <p className="text-[14px] text-[#4a5568] leading-relaxed">{content.goodScore}</p>
        </section>

        {/* Tips */}
        <section className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="font-bold text-[18px] text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Tips to Improve
          </h2>
          <ul className="space-y-2">
            {content.tips.map((tip, i) => (
              <li key={i} className="flex gap-2.5 text-[14px] text-[#4a5568] leading-relaxed">
                <span className="text-[#667eea] font-bold flex-shrink-0 mt-0.5">→</span>
                {tip}
              </li>
            ))}
          </ul>
          {(tool.category === 'click' || tool.category === 'reaction') && !content.hideAChampsTip && <AChampsTipBox />}
        </section>
      </div>

      {/* FAQs */}
      <section>
        <h2 className="font-bold text-[22px] text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {content.faqs.map((faq, i) => (
            <div key={i} className="border border-[#e2e8f0] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-[#f8f9ff]">
                <h3 className="font-semibold text-[15px] text-[#1a1a2e]">{faq.q}</h3>
              </div>
              <div className="px-6 py-4">
                <p className="text-[14px] text-[#4a5568] leading-relaxed">{parseInlineLinks(faq.a)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      {content.cta && (
        <section className="bg-[#f0f4ff] border border-[#667eea]/25 rounded-2xl p-6 text-center">
          <p className="text-[15px] text-[#1a1a2e] font-medium leading-relaxed">{parseInlineLinks(content.cta)}</p>
        </section>
      )}

      {/* Internal linking — related tools */}
      {relatedToolObjects && relatedToolObjects.length > 0 && (
        <section>
          <h2 className="font-bold text-[22px] text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Also Try
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {relatedToolObjects.map(t => (
              <Link
                key={t.id}
                href={`/${t.id}`}
                className="flex items-center gap-3 px-4 py-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl hover:border-[#667eea]/40 hover:bg-[#f0f4ff] transition-colors"
              >
                <span className="text-xl">{t.emoji}</span>
                <span className="text-[13px] font-medium text-[#1a1a2e] leading-snug">{t.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Ownership / E-E-A-T byline */}
      <p className="text-[13px] text-[#718096] text-center pt-2">
        Built and maintained by{' '}
        <Link href="/about/shakoor" className="text-[#667eea] hover:underline">
          Abdul Shakoor
        </Link>
        . Every test runs in your browser, free with no signup; a score is stored only if you choose to submit it to a leaderboard.
      </p>

      {/* Back to all tools */}
      <div className="text-center">
        <Link href="/" className="text-[13px] text-[#667eea] hover:underline">
          ← Back to all tools
        </Link>
      </div>
    </div>
  )
}

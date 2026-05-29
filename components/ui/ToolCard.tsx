import Link from 'next/link'
import type { Tool } from '@/lib/types'

interface ToolCardProps {
  tool: Tool
  index: number
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <Link
      href={`/${tool.id}`}
      id={`card-${tool.id}`}
      aria-label={tool.name}
      className="group relative bg-white border border-[#e2e8f0] rounded-2xl p-5 flex flex-col gap-3.5 transition-all duration-200 shadow-[var(--shadow-card)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:border-transparent"
    >
      {/* Gradient top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r from-[#667eea] to-[#764ba2] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border bg-[#f8f9ff] border-[#e2e8f0] group-hover:bg-[#f0f4ff] group-hover:border-[#667eea]/30 transition-all" aria-hidden="true">
          {tool.emoji}
        </div>
        <div>
          <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#4a5568]">
            Tool {num}
          </div>
          <div className="font-bold text-[19px] text-[#1a1a2e] leading-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            {tool.name}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[13px] text-[#4a5568] leading-relaxed min-h-[2.5em]">{tool.desc}</p>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 mt-auto">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-[#4a5568] bg-[#f8f9ff] border border-[#e2e8f0] px-2.5 py-1 rounded-md">
          {tool.category}
        </span>
        <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white shadow-[0_4px_12px_rgba(102,126,234,0.35)] group-hover:shadow-[0_6px_18px_rgba(102,126,234,0.5)] group-hover:-translate-y-0.5 transition-all">
          <svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true">
            <path d="M1 1.5v7l7-3.5z" />
          </svg>
          Play
        </span>
      </div>
    </Link>
  )
}

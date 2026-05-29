'use client'

import type { ToolProps } from '@/lib/types'

interface PlaceholderProps extends ToolProps {
  name?: string
  emoji?: string
}

export default function ToolPlaceholder({ onClose, name = 'This Tool', emoji = '🔧' }: PlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 min-h-[240px] text-center">
      <div className="text-5xl animate-float">{emoji}</div>
      <div>
        <h3 className="text-xl font-bold text-[#1a1a2e] mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          {name} — Coming Soon
        </h3>
        <p className="text-sm text-[#4a5568] max-w-sm">
          This tool is under construction. Check back soon — it&apos;ll be live before you know it!
        </p>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 bg-[#f0f4ff] border border-[#667eea]/20 rounded-full text-xs font-semibold text-[#667eea]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#667eea] animate-pulse" />
        In Development
      </div>
      <button
        onClick={onClose}
        className="text-sm font-medium text-[#4a5568] hover:text-[#667eea] transition-colors underline underline-offset-2"
      >
        ← Back to tools
      </button>
    </div>
  )
}

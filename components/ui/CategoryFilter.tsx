'use client'

import { useState } from 'react'
import { CATEGORIES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface CategoryFilterProps {
  counts: Record<string, number>
  total: number
}

export default function CategoryFilter({ counts, total }: CategoryFilterProps) {
  const [active, setActive] = useState('all')

  function handleFilter(id: string) {
    setActive(id)
    const grid = document.getElementById('tools-grid')
    if (grid) {
      if (id === 'all') {
        delete grid.dataset.activeFilter
      } else {
        grid.dataset.activeFilter = id
      }
    }
    const countEl = document.getElementById('tool-count')
    if (countEl) {
      countEl.textContent = String(id === 'all' ? total : (counts[id] ?? 0))
    }
  }

  return (
    <div
      className="flex items-center gap-2 flex-wrap mb-6"
      role="tablist"
      aria-label="Filter by category"
    >
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          role="tab"
          aria-selected={active === cat.id}
          onClick={() => handleFilter(cat.id)}
          className={cn(
            'text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full border-[1.5px] transition-all',
            active === cat.id
              ? 'bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white border-transparent shadow-[0_4px_14px_rgba(102,126,234,0.35)]'
              : 'bg-transparent text-[#4a5568] border-[#cbd5e0] hover:border-[#4338ca] hover:text-[#4338ca] hover:bg-[#f0f4ff]'
          )}
        >
          {cat.emoji} {cat.label}
        </button>
      ))}
    </div>
  )
}

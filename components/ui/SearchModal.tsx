'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { TOOLS, ES_INDEXED_TOOLS } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts'

interface SearchItem {
  type: 'tool' | 'article'
  title: string
  desc: string
  href: string
  emoji?: string
  haystack: string
}

const POPULAR_TOOL_IDS = ['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer', 'number-memory', 'color-blind-test']

function toolHref(id: string, isEs: boolean): string {
  if (isEs) return ES_INDEXED_TOOLS.has(id) ? `/es/${id}` : `/${id}`
  return `/${id}`
}

export default function SearchModal({ open, onClose, locale = 'en' }: { open: boolean; onClose: () => void; locale?: 'en' | 'es' }) {
  const isEs = locale === 'es'
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  // Build the search index once per locale.
  const index = useMemo<SearchItem[]>(() => {
    const tools: SearchItem[] = TOOLS.map((t) => ({
      type: 'tool',
      title: t.name,
      desc: t.desc,
      href: toolHref(t.id, isEs),
      emoji: t.emoji,
      haystack: `${t.name} ${t.desc} ${t.keywords.join(' ')}`.toLowerCase(),
    }))
    // The blog only exists in English.
    const articles: SearchItem[] = isEs
      ? []
      : BLOG_POSTS.map((p) => ({
          type: 'article',
          title: p.title,
          desc: p.metaDescription,
          href: `/blog/${p.slug}`,
          haystack: `${p.title} ${p.metaDescription} ${p.keywords ?? ''}`.toLowerCase(),
        }))
    return [...tools, ...articles]
  }, [isEs])

  const popular = useMemo<SearchItem[]>(
    () => POPULAR_TOOL_IDS.map((id) => index.find((i) => i.type === 'tool' && i.href.endsWith(`/${id}`))).filter(Boolean) as SearchItem[],
    [index]
  )

  const results = useMemo<SearchItem[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return popular
    const tokens = q.split(/\s+/)
    return index
      .map((item) => {
        let score = 0
        for (const tok of tokens) {
          const at = item.haystack.indexOf(tok)
          if (at === -1) return null
          score += item.title.toLowerCase().includes(tok) ? 3 : 1
          if (item.title.toLowerCase().startsWith(tok)) score += 2
        }
        return { item, score }
      })
      .filter((r): r is { item: SearchItem; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((r) => r.item)
  }, [query, index, popular])

  // Reset the query and selection the moment the modal opens. Done during render
  // (React's "adjust state when a prop changes" pattern) rather than in an effect,
  // so there is no setState-in-effect and no one-frame flash of stale state.
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setQuery('')
      setActive(0)
    }
  }

  // Focus the input shortly after opening (DOM side effect only, no setState).
  useEffect(() => {
    if (!open) return
    const id = setTimeout(() => inputRef.current?.focus(), 30)
    return () => clearTimeout(id)
  }, [open])

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      const target = results[active]
      if (target) {
        onClose()
        router.push(target.href)
      }
    }
  }

  const showingPopular = query.trim() === ''

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] bg-[#1a1a2e]/50 backdrop-blur-sm"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className="w-full max-w-[600px] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-5 border-b border-[#e2e8f0]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
            placeholder="Search tests and articles…"
            className="flex-1 py-4 text-base text-[#1a1a2e] placeholder:text-[#94a3b8] outline-none bg-transparent"
            aria-label="Search query"
          />
          <button onClick={onClose} aria-label="Close search" className="text-[10px] font-bold text-[#94a3b8] border border-[#e2e8f0] rounded-md px-1.5 py-1 hover:text-[#4a5568] hover:border-[#cbd5e1]">
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto py-2">
          {showingPopular && (
            <p className="px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">Popular tests</p>
          )}
          {results.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-[#4a5568]">
              No results for &ldquo;{query}&rdquo;. Try a tool name like <span className="font-semibold">reaction time</span> or <span className="font-semibold">typing</span>.
            </p>
          ) : (
            <ul>
              {results.map((item, i) => (
                <li key={`${item.type}-${item.href}`}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-3 px-5 py-2.5 transition-colors ${i === active ? 'bg-[#f8f9ff]' : ''}`}
                  >
                    <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg bg-[#f1f5f9] text-base" aria-hidden="true">
                      {item.type === 'tool' ? item.emoji : '📄'}
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-[#1a1a2e] truncate">{item.title}</span>
                      <span className="text-xs text-[#4a5568] truncate">{item.desc}</span>
                    </span>
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-wide text-[#94a3b8] flex-shrink-0">
                      {item.type === 'tool' ? 'Test' : 'Article'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

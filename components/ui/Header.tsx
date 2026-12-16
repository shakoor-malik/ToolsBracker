'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { TOOLS, INDEXED_CATEGORY_HUBS } from '@/lib/constants'
import SearchModal from '@/components/ui/SearchModal'
import ThemeToggle from '@/components/ui/ThemeToggle'

interface HeaderProps {
  locale?: 'en' | 'es'
}

export default function Header({ locale = 'en' }: HeaderProps) {
  const [catOpen, setCatOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()

  const isEs = locale === 'es'

  // Open search with Ctrl/Cmd+K from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // For es→en: strip the /es prefix. For en→es: only deep-link to /es/[tool] if a Spanish page exists for that tool.
  const toolId = pathname.slice(1)
  const isToolPage = TOOLS.some((t) => t.id === toolId)
  const langHref = isEs
    ? pathname.replace(/^\/es(\/|$)/, (_, slash) => slash || '/')
    : isToolPage ? `/es${pathname}` : '/es'

  return (
    <>
    <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} locale={locale} />
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#e2e8f0] shadow-[0_1px_0_rgba(102,126,234,0.06)]">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8 h-16 flex items-center gap-7">
        {/* Brand */}
        <Link href={isEs ? '/es' : '/'} className="flex items-center gap-3 flex-shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-sm shadow-[0_4px_14px_rgba(102,126,234,0.35)] group-hover:shadow-[0_6px_20px_rgba(102,126,234,0.5)] transition-shadow" aria-hidden="true">
            TB
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg text-[#1a1a2e] tracking-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              ToolsBracker
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4338ca]">
              {isEs ? 'Pon a Prueba tus Límites' : 'Test Your Limits'}
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1 ml-2">
          <Link href={isEs ? '/es#herramientas' : '/#tools'} className="text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors">
            {isEs ? 'Todas las Herramientas' : 'All Tools'}
          </Link>

          {/* Categories dropdown — English only; Spanish links to English category hubs */}
          <div className="relative">
            <button
              onClick={() => setCatOpen((o) => !o)}
              onBlur={() => setTimeout(() => setCatOpen(false), 150)}
              className="flex items-center gap-1 text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors"
              aria-expanded={catOpen}
              aria-haspopup="true"
            >
              {isEs ? 'Categorías' : 'Categories'}
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>

            {catOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-52 bg-white border border-[#e2e8f0] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] py-1.5 z-50">
                {INDEXED_CATEGORY_HUBS.map((hub) => (
                  <Link
                    key={hub.id}
                    href={`/${hub.slug}`}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] transition-colors"
                    onClick={() => setCatOpen(false)}
                  >
                    <span className="text-base" aria-hidden="true">{hub.emoji}</span>
                    {hub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {!isEs && (
            <>
              <Link href="/#features" className="text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors">
                Features
              </Link>
              <Link href="/blog" className="text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors">
                About
              </Link>
            </>
          )}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          {/* Search trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label={isEs ? 'Buscar' : 'Search'}
            className="flex items-center gap-2 text-[#94a3b8] hover:text-[#667eea] hover:border-[#667eea] border border-[#e2e8f0] rounded-xl px-2.5 py-2 lg:pr-3 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
            </svg>
            <span className="hidden lg:inline text-sm font-medium">{isEs ? 'Buscar' : 'Search'}</span>
            <span className="hidden lg:inline text-[10px] font-bold border border-[#e2e8f0] rounded px-1 py-0.5 leading-none">⌘K</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#4a5568]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot" />
            {isEs ? 'Herramientas activas' : 'Tools live'}
          </div>

          {/* Language switcher — only the Spanish→English direction. The English
              site does not promote the paused /es section (AdSense Phase 2). */}
          {isEs && (
            <a
              href={langHref}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#4a5568] hover:text-[#667eea] px-2.5 py-1.5 rounded-lg border border-[#e2e8f0] hover:border-[#667eea] transition-colors"
              aria-label="Switch to English"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              English
            </a>
          )}

          <ThemeToggle />

          <Link
            href={isEs ? '/es#herramientas' : '/#tools'}
            className="hidden sm:inline-flex bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.5)] hover:-translate-y-0.5 transition-all"
          >
            {isEs ? 'Empezar' : 'Start Testing'}
          </Link>
        </div>
      </div>
    </header>
    </>
  )
}

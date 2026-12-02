'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { TOOLS, INDEXED_CATEGORY_HUBS, ES_INDEXED_TOOLS, PT_INDEXED_TOOLS, PT_SLUG_TO_ID, PT_ID_TO_SLUG } from '@/lib/constants'
import SearchModal from '@/components/ui/SearchModal'
import ThemeToggle from '@/components/ui/ThemeToggle'

interface HeaderProps {
  locale?: 'en' | 'es' | 'pt'
}

export default function Header({ locale = 'en' }: HeaderProps) {
  const [catOpen, setCatOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()

  const isEs = locale === 'es'
  const isPt = locale === 'pt'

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

  // Resolve which tool (if any) this page is, across all three locales, so the
  // language switcher can link to the twin page when it exists.
  let currentToolId = ''
  if (pathname.startsWith('/pt/')) {
    currentToolId = PT_SLUG_TO_ID[pathname.slice(4)] ?? ''
  } else if (pathname.startsWith('/es/')) {
    currentToolId = pathname.slice(4)
  } else {
    const id = pathname.slice(1)
    if (TOOLS.some((t) => t.id === id)) currentToolId = id
  }

  // Each language links to the twin tool page if that language has one, else to
  // that language's hub. Never auto-redirect — this is a manual switch only.
  const enHref = currentToolId ? `/${currentToolId}` : '/'
  const esHref = currentToolId && ES_INDEXED_TOOLS.has(currentToolId) ? `/es/${currentToolId}` : '/es'
  const ptHref = currentToolId && PT_INDEXED_TOOLS.has(currentToolId) ? `/pt/${PT_ID_TO_SLUG[currentToolId]}` : '/pt'
  const langLinks: { code: 'en' | 'es' | 'pt'; label: string; href: string }[] = [
    { code: 'en', label: 'EN', href: enHref },
    { code: 'es', label: 'ES', href: esHref },
    { code: 'pt', label: 'PT', href: ptHref },
  ]

  const homeHref = isPt ? '/pt' : isEs ? '/es' : '/'
  const allToolsHref = isPt ? '/pt#ferramentas' : isEs ? '/es#herramientas' : '/#tools'
  const tagline = isPt ? 'Teste Seus Limites' : isEs ? 'Pon a Prueba tus Límites' : 'Test Your Limits'
  const allToolsLabel = isPt ? 'Todas as Ferramentas' : isEs ? 'Todas las Herramientas' : 'All Tools'
  const searchLabel = isPt ? 'Buscar' : isEs ? 'Buscar' : 'Search'
  const toolsLive = isPt ? 'ferramentas ativas' : isEs ? 'herramientas activas' : 'tools live'
  const startLabel = isPt ? 'Começar' : isEs ? 'Empezar' : 'Start Testing'

  return (
    <>
    <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} locale={locale} />
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#e2e8f0] shadow-[0_1px_0_rgba(102,126,234,0.06)]">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8 h-16 flex items-center gap-7">
        {/* Brand */}
        <Link href={homeHref} className="flex items-center gap-3 flex-shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-sm shadow-[0_4px_14px_rgba(102,126,234,0.35)] group-hover:shadow-[0_6px_20px_rgba(102,126,234,0.5)] transition-shadow" aria-hidden="true">
            TB
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg text-[#1a1a2e] tracking-tight" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              ToolsBracker
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4338ca]">
              {tagline}
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1 ml-2">
          <Link href={allToolsHref} className="text-sm font-medium text-[#4a5568] hover:text-[#1a1a2e] hover:bg-[#f8f9ff] px-3 py-2 rounded-lg transition-colors">
            {allToolsLabel}
          </Link>

          {/* Categories dropdown — English and Spanish link to English category hubs.
              Hidden on pt so the Portuguese header never links out to English hubs. */}
          {!isPt && (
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
          )}

          {!isEs && !isPt && (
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
            aria-label={searchLabel}
            className="flex items-center gap-2 text-[#94a3b8] hover:text-[#667eea] hover:border-[#667eea] border border-[#e2e8f0] rounded-xl px-2.5 py-2 lg:pr-3 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
            </svg>
            <span className="hidden lg:inline text-sm font-medium">{searchLabel}</span>
            <span className="hidden lg:inline text-[10px] font-bold border border-[#e2e8f0] rounded px-1 py-0.5 leading-none">⌘K</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#4a5568]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot" />
            33 {toolsLive}
          </div>

          {/* Language switcher — EN / ES / PT. Links to the twin page if it
              exists, else that language's hub. Manual only, never auto-redirects. */}
          <div className="hidden sm:flex items-center rounded-lg border border-[#e2e8f0] overflow-hidden" role="group" aria-label="Language">
            {langLinks.map((l) => (
              <a
                key={l.code}
                href={l.href}
                aria-current={l.code === locale ? 'true' : undefined}
                className={[
                  'text-xs font-bold px-2.5 py-1.5 transition-colors',
                  l.code === locale
                    ? 'bg-[#667eea] text-white'
                    : 'text-[#4a5568] hover:text-[#667eea] hover:bg-[#f8f9ff]',
                ].join(' ')}
              >
                {l.label}
              </a>
            ))}
          </div>

          <ThemeToggle />

          <Link
            href={allToolsHref}
            className="hidden sm:inline-flex bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.5)] hover:-translate-y-0.5 transition-all"
          >
            {startLabel}
          </Link>
        </div>
      </div>
    </header>
    </>
  )
}

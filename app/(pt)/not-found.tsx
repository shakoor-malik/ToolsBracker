import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Página Não Encontrada',
  robots: { index: false, follow: false },
}

const popularTools = [
  { label: '🖱️ Teste de CPS', href: '/pt/teste-de-cps' },
  { label: '⚡ Teste de Reação', href: '/pt/teste-de-tempo-de-reacao' },
  { label: '🎯 Treino de Mira', href: '/pt/treino-de-mira' },
  { label: '⌨️ Teste de Digitação', href: '/pt/teste-de-digitacao' },
]

export default function NotFound() {
  return (
    <>
      <Header locale="pt" />
      <main className="min-h-[60vh] flex items-center justify-center px-6 py-16">
        <div className="max-w-[560px] w-full text-center">
          <div className="text-7xl mb-4" aria-hidden="true">🎯</div>
          <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            404 — Página Não Encontrada
          </h1>
          <p className="text-[#4a5568] leading-relaxed mb-8">
            Esta página não existe ou foi movida. Experimente um dos nossos testes mais populares.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
            {popularTools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="px-4 py-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl text-sm font-medium text-[#1a1a2e] hover:border-[#667eea]/40 hover:bg-[#f0f4ff] transition-colors"
              >
                {t.label}
              </Link>
            ))}
          </div>

          <Link
            href="/pt"
            className="inline-block bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white font-bold text-sm uppercase tracking-wider px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:-translate-y-0.5 transition-all"
          >
            Voltar para Todos os Testes
          </Link>
        </div>
      </main>
      <Footer locale="pt" />
    </>
  )
}

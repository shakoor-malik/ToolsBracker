import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Página No Encontrada',
  robots: { index: false, follow: false },
}

const popularTools = [
  { label: '🖱️ CPS Test', href: '/es/cps-test' },
  { label: '⚡ Tiempo de Reacción', href: '/es/reaction-time' },
  { label: '⌨️ Velocidad de Escritura', href: '/es/typing-speed' },
  { label: '🎯 Entrenador de Puntería', href: '/es/aim-trainer' },
]

export default function NotFound() {
  return (
    <>
      <Header locale="es" />
      <main className="min-h-[60vh] flex items-center justify-center px-6 py-16">
        <div className="max-w-[560px] w-full text-center">
          <div className="text-7xl mb-4" aria-hidden="true">🎯</div>
          <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            404 — Página No Encontrada
          </h1>
          <p className="text-[#4a5568] leading-relaxed mb-8">
            Esta página no existe o se ha movido. Prueba una de nuestras herramientas más populares.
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
            href="/es"
            className="inline-block bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white font-bold text-sm uppercase tracking-wider px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:-translate-y-0.5 transition-all"
          >
            Volver a Todas las Herramientas
          </Link>
        </div>
      </main>
      <Footer locale="es" />
    </>
  )
}

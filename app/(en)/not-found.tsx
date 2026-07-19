import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
}

const popularTools = [
  { label: '🖱️ CPS Test', href: '/cps-test' },
  { label: '⚡ Reaction Time Test', href: '/reaction-time' },
  { label: '⌨️ Typing Speed Test', href: '/typing-speed' },
  { label: '🎯 Aim Trainer', href: '/aim-trainer' },
  { label: '🧠 Number Memory Test', href: '/number-memory' },
  { label: '🔊 Hearing Age Test', href: '/hearing-test' },
]

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[60vh] flex items-center justify-center px-6 py-16">
        <div className="max-w-[560px] w-full text-center">
          <div className="text-7xl mb-4" aria-hidden="true">🎯</div>
          <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            404 — Page Not Found
          </h1>
          <p className="text-[#4a5568] leading-relaxed mb-8">
            That page doesn&apos;t exist or has moved. Your reaction time is fine — the link just missed the target.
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
            href="/"
            className="inline-block bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white font-bold text-sm uppercase tracking-wider px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:-translate-y-0.5 transition-all"
          >
            Back to All Tools
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

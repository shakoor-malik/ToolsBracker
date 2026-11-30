import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'About Shakoor | ToolsBracker Founder',
  description: 'Abdul Shakoor is the founder of ToolsBracker, a free gaming benchmark tool site with 33 tools built in Next.js.',
  alternates: { canonical: 'https://toolsbracker.com/about/shakoor' },
  robots: { index: true, follow: true },
}

const expertise = [
  'Web Development',
  'Gaming Tools',
  'Browser Benchmarks',
  'Next.js',
  'TypeScript',
  'Performance Optimization',
]

export default function ShakoorPage() {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdul Shakoor',
    url: 'https://toolsbracker.com/about/shakoor',
    jobTitle: 'Founder',
    worksFor: {
      '@type': 'Organization',
      name: 'ToolsBracker',
      url: 'https://toolsbracker.com',
    },
    sameAs: [
      'https://github.com/shakoor-malik',
      'https://www.linkedin.com/company/toolsbracker',
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 border-b border-[#e2e8f0] py-14 px-6">
          <div className="max-w-[860px] mx-auto">
            <nav className="flex items-center gap-2 text-sm text-[#718096] mb-6 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#667eea] transition-colors">ToolsBracker</Link>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 2l4 4-4 4" />
              </svg>
              <Link href="/about" className="hover:text-[#667eea] transition-colors">About</Link>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 2l4 4-4 4" />
              </svg>
              <span className="text-[#1a1a2e] font-medium" aria-current="page">Shakoor</span>
            </nav>

            {/* Profile card */}
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-2xl flex-shrink-0 shadow-[0_4px_20px_rgba(102,126,234,0.4)]">
                S
              </div>
              <div>
                <h1 className="rd-h1 text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Abdul Shakoor
                </h1>
                <p className="text-[#667eea] font-semibold text-base mb-3">Founder, ToolsBracker</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/shakoor-malik"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shakoor on GitHub"
                    className="flex items-center gap-1.5 text-sm text-[#718096] hover:text-[#1a1a2e] transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    Abdul Shakoor
                  </a>
                  <a
                    href="https://www.linkedin.com/company/toolsbracker"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ToolsBracker on LinkedIn"
                    className="flex items-center gap-1.5 text-sm text-[#718096] hover:text-[#0077b5] transition-colors"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <article className="rd-prose max-w-[860px] mx-auto px-6 md:px-8 py-12">

          {/* Bio */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              About
            </h2>
            <div className="p-6 bg-[#f8f9ff] rounded-2xl border-l-4 border-[#667eea] mb-6">
              <p className="text-[#1a1a2e] text-lg leading-relaxed">
                Abdul Shakoor built ToolsBracker because he got tired of reaction time sites rounding 213ms to 200ms. He wanted numbers a gamer could actually trust, so he built 33 browser-based benchmark tools from scratch. The tools, the design, the content, and the ongoing improvements: that&apos;s all him.
              </p>
            </div>
            <p className="text-[#4a5568] leading-relaxed mb-4">
              The platform runs on Next.js, TypeScript, and Tailwind CSS, deployed on Vercel. Every tool measures in the browser with no server round-trips, because local calculation is faster and your results never need to leave your machine.
            </p>
            <p className="text-[#4a5568] leading-relaxed">
              If it runs in a browser and measures something a gamer cares about, there&apos;s a good chance it&apos;s already on ToolsBracker.
            </p>
          </section>

          {/* Expertise */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Expertise
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {expertise.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-[#f0f4ff] text-[#4338ca] border border-[#4338ca]/20 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Try the tools
            </h2>
            <p className="text-white/80 mb-6">33 free browser benchmarks. No signup, instant results.</p>
            <Link
              href="/#tools"
              className="inline-block bg-white text-[#667eea] font-bold text-sm uppercase tracking-wider px-8 py-3 rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all"
            >
              Start Testing Free
            </Link>
          </div>

        </article>
      </main>
      <Footer />
    </>
  )
}

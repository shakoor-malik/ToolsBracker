import Link from 'next/link'

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Hero section"
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 80% 0%, rgba(102,126,234,0.12) 0%, transparent 60%), radial-gradient(ellipse at -5% 40%, rgba(118,75,162,0.07) 0%, transparent 60%), #ffffff',
      }}
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-8 py-20 md:py-28 grid lg:grid-cols-2 items-center gap-12">
        {/* Left content */}
        <div>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="flex items-center gap-2 bg-[#f0f4ff] text-[#4338ca] border border-[#4338ca]/20 text-xs font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full">
              ✦ Free browser tools &nbsp;·&nbsp; No download required
            </span>
          </div>

          <h1
            className="font-extrabold leading-[1.05] tracking-tight mb-3"
            style={{ fontFamily: 'var(--font-space-grotesk)', fontSize: 'clamp(1.9rem, 4.5vw, 3.4rem)' }}
          >
            Free CPS Test, Reaction Time &amp;{' '}
            <span className="gradient-text-hero">Gaming Benchmark</span>
            {' '}Tools
          </h1>

          <p className="text-base font-semibold text-[#4338ca] mb-5">
            Benchmark your gaming skills with precision
          </p>

          <p className="text-[17px] leading-relaxed text-[#4a5568] max-w-[520px] mb-8">
            Test your clicks per second, reaction time, WPM, aim accuracy and more.
            33 free browser tools built for gamers. No download, no signup, open and play instantly.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <Link
              href="#tools"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-[0_6px_24px_rgba(102,126,234,0.4)] hover:shadow-[0_10px_36px_rgba(102,126,234,0.5)] hover:-translate-y-0.5 transition-all"
            >
              <svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor" aria-hidden="true">
                <path d="M1 1.5v9l9-4.5z" />
              </svg>
              Start a Test
            </Link>
            <Link
              href="#tools"
              className="inline-flex items-center gap-2 bg-white text-[#1a1a2e] font-semibold text-sm px-6 py-3.5 rounded-xl border-[1.5px] border-[#cbd5e0] shadow-sm hover:border-[#667eea] hover:text-[#667eea] hover:bg-[#f8f9ff] hover:-translate-y-0.5 transition-all"
            >
              Browse 33 Tools
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </Link>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap items-stretch bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl overflow-hidden shadow-sm max-w-[600px]">
            {[
              { num: '33', unit: '+', label: 'Free Tools' },
              { num: 'Instant', unit: '', label: 'Sub-100ms response' },
              { num: '100', unit: '%', label: 'Free Forever' },
              { num: '0', unit: '', label: 'Sign-ups' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`flex-1 min-w-[120px] px-5 py-4 flex flex-col gap-1 ${i < 3 ? 'border-r border-[#e2e8f0]' : ''}`}
              >
                <span className="font-extrabold text-2xl leading-none text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {s.num}<em className="not-italic text-[#4338ca]">{s.unit}</em>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4a5568]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: floating deco cards */}
        <div className="hidden lg:flex flex-col gap-4 pointer-events-none" aria-hidden="true">
          {[
            { icon: '⚡', label: 'Instant Results', sub: 'No load time, no delays', badge: 'Fast', delay: '0s' },
            { icon: '🔒', label: 'No Sign-Up Required', sub: 'Open any tool and play instantly', badge: 'Free', delay: '1.2s' },
            { icon: '📶', label: 'Works Offline', sub: 'Loads once, runs anywhere', badge: 'Offline', delay: '2.4s' },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white border border-[#e2e8f0] rounded-2xl px-5 py-4 flex items-center gap-3 shadow-[0_8px_32px_rgba(102,126,234,0.12)] w-[260px]"
              style={{ animation: `float 4s ${card.delay} ease-in-out infinite`, marginLeft: card.delay === '1.2s' ? '0' : '32px' }}
            >
              <div className="w-11 h-11 rounded-xl bg-[#f8f9ff] border border-[#e2e8f0] flex items-center justify-center text-xl flex-shrink-0">
                {card.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-[#1a1a2e]">{card.label}</div>
                <div className="text-xs text-[#4a5568] mt-0.5">{card.sub}</div>
              </div>
              <div className="flex-shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#f0f4ff] text-[#667eea]">
                {card.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

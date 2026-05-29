export default function Features() {
  const features = [
    {
      icon: '⚡',
      color: 'bg-[#f0f4ff] border-[#667eea]/15',
      title: 'Instant Launch',
      desc: 'Click any tool and it opens inline — zero page reloads, results in under a second.',
    },
    {
      icon: '🔒',
      color: 'bg-[#f5f0ff] border-[#764ba2]/15',
      title: 'No Sign-up Needed',
      desc: 'Just open the page and start testing. No account, no email, no personal data collected.',
    },
    {
      icon: '📱',
      color: 'bg-[#f0f9ff] border-[#0ea5e9]/15',
      title: 'Works Everywhere',
      desc: 'Runs on any modern desktop or mobile browser. Even works offline once loaded.',
    },
    {
      icon: '🎯',
      color: 'bg-[#fff8f0] border-[#f97316]/15',
      title: 'Accurate Results',
      desc: 'High-precision timers built for competitive accuracy — results down to the millisecond.',
    },
  ]

  return (
    <section id="features" className="bg-[#f8f9ff] border-y border-[#e2e8f0] py-16">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8">
        <h2
          className="font-bold text-center text-[26px] text-[#1a1a2e] mb-10"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Why ToolsBracker?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-[#e2e8f0] rounded-2xl p-6 flex flex-col gap-3 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(102,126,234,0.12)] transition-all"
            >
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl flex-shrink-0 ${f.color}`}>
                {f.icon}
              </div>
              <div className="font-bold text-[17px] text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {f.title}
              </div>
              <p className="text-sm text-[#4a5568] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

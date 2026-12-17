import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import SocialLinks from '@/components/ui/SocialLinks'

export const metadata: Metadata = {
  title: 'About Us — ToolsBracker',
  description: 'ToolsBracker was founded by Abdul Shakoor to provide global gamers with the fastest, most accurate benchmarking tools available. Free, private, and instantaneous.',
  alternates: { canonical: 'https://toolsbracker.com/about' },
  robots: { index: true, follow: true },
}

const stats = [
  { value: 'Free', label: 'Every tool' },
  { value: '0', label: 'Sign-ups required' },
  { value: '0 bytes', label: 'Data we collect from tests' },
  { value: '100%', label: 'Free, forever' },
]

const values = [
  {
    title: 'Accessible',
    body: 'No accounts, no downloads, no paywalls. Every tool is one click away for anyone with a browser.',
  },
  {
    title: 'Private',
    body: 'Your scores stay on your device by default. Nothing is sent to our servers unless you choose to submit a result to a public leaderboard, and even then it is only the score, a nickname, and a country flag.',
  },
  {
    title: 'Instantaneous',
    body: 'Results appear the moment you finish. No loading spinners, no waiting for a server to crunch numbers you could crunch yourself.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 border-b border-[#e2e8f0] py-14 px-6">
          <div className="max-w-[860px] mx-auto">
            <nav className="flex items-center gap-2 text-sm text-[#718096] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#667eea] transition-colors">ToolsBracker</Link>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 2l4 4-4 4" />
              </svg>
              <span className="text-[#1a1a2e] font-medium" aria-current="page">About Us</span>
            </nav>
            <h1 className="rd-h1 text-4xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Built for Precision. Designed for Gamers.
            </h1>
            <p className="text-[#4a5568] text-lg leading-relaxed max-w-[640px]">
              ToolsBracker is a free browser-based platform of gaming benchmarks. The goal has always been simple: give every player a number they can trust, the moment they ask for it.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-[#e2e8f0] py-10 px-6 bg-white" aria-label="Key facts">
          <div className="max-w-[860px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-[#667eea] mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {s.value}
                </div>
                <div className="text-sm text-[#718096]">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <article className="rd-prose max-w-[860px] mx-auto px-6 md:px-8 py-12 text-[#4a5568] leading-relaxed">

          {/* Mission */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Our Mission
            </h2>
            <p className="text-[#1a1a2e] text-lg leading-relaxed mb-5 p-6 bg-[#f8f9ff] rounded-2xl border-l-4 border-[#667eea]">
              ToolsBracker was founded by Abdul Shakoor, a developer and motion designer dedicated to gaming precision. Based in Pakistan, our mission is to provide global gamers with the fastest, most accurate benchmarking tools available. We believe that performance data should be accessible, private, and instantaneous.
            </p>
            <p className="mb-4">
              Most benchmarking sites treat precision as optional. Timers that round to the nearest hundred milliseconds. Click counters that miss inputs. Results buried behind modal overlays while a server somewhere processes something that your own browser could have calculated in microseconds.
            </p>
            <p>
              Every tool on ToolsBracker is built to fix that. If your reaction time is 213ms, you see 213ms. Not 200ms. Not a range. The number.
            </p>
          </section>

          {/* Founder */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              The Person Behind It
            </h2>
            <div className="flex items-start gap-5 p-6 bg-[#f8f9ff] rounded-2xl border border-[#e2e8f0] mb-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-xl flex-shrink-0 shadow-[0_4px_14px_rgba(102,126,234,0.35)]">
                AS
              </div>
              <div>
                <div className="font-bold text-[#1a1a2e] text-lg mb-0.5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Abdul Shakoor
                </div>
                <div className="text-sm text-[#667eea] font-semibold mb-1">
                  Developer &amp; Motion Graphics Designer
                </div>
                <div className="text-sm text-[#718096]">Punjab, Pakistan</div>
              </div>
            </div>
            <p className="mb-4">
              Abdul Shakoor started ToolsBracker because he wanted a testing suite he could actually trust. As someone who works in motion design, he&apos;s used to thinking about timing at the frame level. When he tested his own reaction time on popular sites, the numbers didn&apos;t match reality. The tools were sloppy. So he built better ones.
            </p>
            <p>
              He handles everything on this site: the tools, the design, the content, and the ongoing improvements. When you contact us, you&apos;re talking to the person who wrote the code.
            </p>
          </section>

          {/* Values */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              What We Stand For
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {values.map((v) => (
                <div key={v.title} className="p-5 bg-white rounded-2xl border border-[#e2e8f0]">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center mb-3">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7l3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    {v.title}
                  </h3>
                  <p className="text-sm text-[#4a5568] leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Methodology */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              How the Tools Are Built
            </h2>
            <p className="mb-4">
              Most timed tests on this site use the browser&apos;s <code className="text-[13px] bg-[#f8f9ff] border border-[#e2e8f0] rounded px-1.5 py-0.5">performance.now()</code> API,
              which provides sub-millisecond timestamps independent of system clock adjustments. The click-speed tests work differently: they count your
              raw clicks over a fixed countdown and divide by the duration. Click counters listen to raw input events rather than
              UI button states, so rapid inputs are not dropped. Audio tests generate tones through the Web Audio API at exact frequencies instead of
              playing compressed audio files that smear the signal.
            </p>
            <p className="mb-4">
              Your results are stored in your own browser&apos;s local storage so you can track personal bests between sessions. Nothing is uploaded
              unless you explicitly choose to submit a score to a public leaderboard, and even then it&apos;s just the score, a nickname, and a country flag.
            </p>
            <p>
              The benchmark figures quoted across the site (average reaction times, WPM ranges, digit span norms) come from published research and
              widely replicated findings, and the source is named in the content wherever a specific study is referenced. When something is a community
              estimate rather than peer-reviewed science, the text says so.
            </p>
          </section>

          {/* Transparency */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              How the Site Stays Free
            </h2>
            <p className="mb-4">
              ToolsBracker is supported by advertising and the occasional affiliate recommendation. When ads are shown they are served through Google
              AdSense and kept away from the test areas so they never interfere with timing accuracy. Some pages mention training hardware through an affiliate
              partnership; if you buy through those links we may earn a commission at no extra cost to you, and we only place them on pages where
              the product is genuinely relevant to the skill being tested.
            </p>
            <p>
              No tool on this site will ever sit behind a paywall, require an account, or hold your result hostage for an email address.
              That&apos;s the deal, and it doesn&apos;t change.
            </p>
          </section>

          {/* Follow us */}
          <div className="mb-10 text-center">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#718096] mb-3">Follow Us</p>
            <SocialLinks className="justify-center" />
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Ready to test your limits?
            </h2>
            <p className="text-white/80 mb-6">Free tools. No signup. Instant results.</p>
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

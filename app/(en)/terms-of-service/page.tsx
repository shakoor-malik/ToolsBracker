import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'ToolsBracker Terms of Service — acceptable use, prohibited bot activity, intellectual property, and disclaimers.',
  alternates: { canonical: 'https://toolsbracker.com/terms-of-service' },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'May 4, 2026'

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main>
        {/* Page hero */}
        <section className="bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 border-b border-[#e2e8f0] py-14 px-6">
          <div className="max-w-[860px] mx-auto">
            <nav className="flex items-center gap-2 text-sm text-[#718096] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#667eea] transition-colors">ToolsBracker</Link>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 2l4 4-4 4" /></svg>
              <span className="text-[#1a1a2e] font-medium" aria-current="page">Terms of Service</span>
            </nav>
            <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Terms of Service
            </h1>
            <p className="text-[#4a5568] text-sm">Last updated: {LAST_UPDATED}</p>
          </div>
        </section>

        {/* Content */}
        <article className="max-w-[860px] mx-auto px-6 md:px-8 py-12 text-[#4a5568] leading-relaxed">

          <section className="mb-10">
            <p className="text-[#1a1a2e] text-lg mb-4">
              These Terms of Service (&quot;Terms&quot;) govern your access to and use of <strong>toolsbracker.com</strong> (&quot;the Site&quot;), operated by ToolsBracker. By visiting or using the Site, you agree to these Terms. If you do not agree, do not use the Site.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>1. Nature of the Service</h2>
            <p className="mb-3">
              ToolsBracker provides free, browser-based benchmarking tools including — but not limited to — CPS tests, reaction time tests, typing speed tests, memory tests, and aim trainers. These tools are provided for <strong>entertainment and educational purposes only</strong>.
            </p>
            <p>
              Results produced by these tools are indicative measurements intended to help you understand your baseline skills and track personal improvement. They are not certified or professional assessments and should not be treated as such.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>2. Eligibility</h2>
            <p>
              You must be at least 13 years old (or 16 in the EEA) to use this Site. By using ToolsBracker, you represent that you meet this age requirement. Users under the applicable minimum age must have verifiable parental consent.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>3. Prohibited Use — No Automated Scripts or Bots</h2>
            <p className="mb-3">
              The integrity of every result on ToolsBracker depends on real human input. Because of this, the following are <strong>strictly prohibited</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Using automated scripts, bots, macros, or any software that simulates mouse clicks, keystrokes, or other human interaction with the benchmarking tools.</li>
              <li>Using hardware-level automation (auto-clickers, rapid-fire controllers, jitter scripts) to artificially inflate test scores.</li>
              <li>Attempting to manipulate, reverse-engineer, or tamper with the scoring logic of any tool.</li>
              <li>Submitting fraudulent or artificially generated scores to any leaderboard or comparison feature.</li>
              <li>Using the Site in any way that imposes an unreasonable load on our servers or infrastructure.</li>
            </ul>
            <p>
              Violations of this section may result in being blocked from the Site. We reserve the right to discard results we reasonably believe were generated through prohibited means.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>4. Acceptable Use</h2>
            <p className="mb-3">When using ToolsBracker, you agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Attempt to gain unauthorised access to any part of the Site or its underlying systems.</li>
              <li>Introduce malware, viruses, or any harmful code.</li>
              <li>Scrape, crawl, or harvest content from the Site without our written consent.</li>
              <li>Use the Site for any unlawful purpose or in violation of any applicable local, national, or international law.</li>
              <li>Reproduce or resell any part of the Site or its content for commercial purposes without prior written permission.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>5. Intellectual Property</h2>
            <p className="mb-3">
              All content on ToolsBracker — including the tool designs, source code, written content, graphics, branding, and the &quot;ToolsBracker&quot; name — is the intellectual property of ToolsBracker and is protected by applicable copyright and trademark law.
            </p>
            <p>
              You may share links to the Site and quote brief excerpts with attribution. Any other reproduction, distribution, or commercial use requires explicit written permission from us.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>6. Disclaimer of Warranties</h2>
            <p className="mb-3">
              ToolsBracker is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, express or implied. We do not guarantee that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The Site will be uninterrupted, error-free, or free of viruses.</li>
              <li>Test results will be accurate for any particular hardware or software configuration.</li>
              <li>The Site will meet your specific requirements or expectations.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, ToolsBracker and its owner shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Site. Our total liability for any claim shall not exceed the amount you paid us in the 12 months prior to the claim (which, since the Site is free, is zero).
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>8. Third-Party Links and Advertising</h2>
            <p>
              The Site may contain advertisements served by Google AdSense and links to third-party websites. We are not responsible for the content, privacy practices, or accuracy of any third-party site. Clicking a third-party link is at your own risk.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>9. Changes to These Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes take effect when posted on this page, indicated by a new &quot;Last updated&quot; date. Your continued use of the Site after changes constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>10. Governing Law</h2>
            <p>
              These Terms are governed by the laws of Pakistan. Any disputes shall be subject to the exclusive jurisdiction of the courts of Pindi Gheb, Punjab, Pakistan.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>11. Contact</h2>
            <p>
              Questions about these Terms? Email us at{' '}
              <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline font-medium">contact@toolsbracker.com</a>.
            </p>
          </section>

        </article>
      </main>
      <Footer />
    </>
  )
}

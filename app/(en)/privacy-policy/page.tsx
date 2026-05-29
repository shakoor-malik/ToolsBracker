import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'ToolsBracker Privacy Policy — how we handle data, cookies, Google AdSense, GDPR, and CCPA rights.',
  alternates: { canonical: 'https://toolsbracker.com/privacy-policy' },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'May 4, 2026'

export default function PrivacyPolicyPage() {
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
              <span className="text-[#1a1a2e] font-medium" aria-current="page">Privacy Policy</span>
            </nav>
            <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Privacy Policy
            </h1>
            <p className="text-[#4a5568] text-sm">Last updated: {LAST_UPDATED}</p>
          </div>
        </section>

        {/* Content */}
        <article className="max-w-[860px] mx-auto px-6 md:px-8 py-12 text-[#4a5568] leading-relaxed">

          <section className="mb-10">
            <p className="text-[#1a1a2e] text-lg mb-4">
              ToolsBracker (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates <strong>toolsbracker.com</strong> — a free, browser-based platform for gaming benchmarks including click speed, reaction time, typing speed, and 30+ other tests. This Privacy Policy explains what data we collect, how we use it, and your rights.
            </p>
            <p>
              By using ToolsBracker you agree to the practices described below. If you disagree with any part of this policy, please discontinue use of the site.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>1. No Data Collection from Benchmarking Tools</h2>
            <p className="mb-3">
              The core benchmarking tools on ToolsBracker — including the CPS Test, Reaction Time Test, Typing Speed Test, and all other interactive tests — <strong>do not collect, store, or transmit any personal data</strong>. Your scores exist only in your browser session. When you close or refresh the tab, the data is gone. We never see it.
            </p>
            <p>
              No account is required. No results are uploaded to our servers. No keystroke logging occurs at any point during testing.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>2. Information We Collect Automatically</h2>
            <p className="mb-3">When you visit ToolsBracker, standard web server and analytics tools may collect:</p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>Your browser type and version</li>
              <li>The pages you visit and how long you spend on them</li>
              <li>Your approximate geographic region (country or city level, not precise location)</li>
              <li>The device type (desktop, mobile, tablet) and operating system</li>
              <li>Referral source (e.g., search engine or another website that linked to us)</li>
            </ul>
            <p>
              This data is aggregated and anonymous. We cannot identify you personally from it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>3. Cookies</h2>
            <p className="mb-3">ToolsBracker uses cookies in two contexts:</p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Analytics Cookies</h3>
            <p className="mb-4">
              We use Vercel Analytics to understand how the site is used. These cookies help us improve performance and content. They do not track you across other websites.
            </p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Advertising Cookies (Google AdSense / DoubleClick DART)</h3>
            <p className="mb-3">
              ToolsBracker uses Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies — including the DoubleClick DART cookie — to serve ads based on your visits to this site and other sites on the internet.
            </p>
            <p className="mb-3">
              The DART cookie enables Google to show you ads relevant to your interests. It does not collect personally identifiable information. You can opt out of the use of the DART cookie by visiting the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Google ad and content network Privacy Policy</a>.
            </p>
            <p>
              You can also manage your Google ad preferences at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">adssettings.google.com</a>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>4. Third-Party Services</h2>
            <p className="mb-3">We integrate the following third-party services, each governed by their own privacy policies:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google AdSense</strong> — advertising platform. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Vercel Analytics</strong> — site performance and usage analytics. <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Google Fonts</strong> — web font delivery. Fonts are loaded from Google servers; your IP address may be sent to Google.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>5. GDPR Rights (European Users)</h2>
            <p className="mb-3">If you are located in the European Economic Area (EEA), you have the following rights under the General Data Protection Regulation:</p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li><strong>Right to access</strong> — request a copy of any personal data we hold about you.</li>
              <li><strong>Right to rectification</strong> — request correction of inaccurate data.</li>
              <li><strong>Right to erasure</strong> — request deletion of your personal data where applicable.</li>
              <li><strong>Right to restrict processing</strong> — ask us to limit how we process your data.</li>
              <li><strong>Right to data portability</strong> — receive your data in a structured, machine-readable format.</li>
              <li><strong>Right to object</strong> — object to processing of your data, including for direct marketing.</li>
            </ul>
            <p>
              Because we collect minimal data through the site itself, most of these rights will apply to data held by our third-party processors (Google, Vercel). You may exercise those rights directly with those providers or by contacting us at <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline">contact@toolsbracker.com</a>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>6. CCPA Rights (California Users)</h2>
            <p className="mb-3">
              If you are a California resident, the California Consumer Privacy Act (CCPA) grants you additional rights:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>The right to know what personal information is collected, used, shared, or sold.</li>
              <li>The right to delete personal information held by us.</li>
              <li>The right to opt out of the sale of personal information. <strong>We do not sell personal information.</strong></li>
              <li>The right to non-discrimination when exercising your CCPA rights.</li>
            </ul>
            <p>
              To submit a CCPA request, email us at <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline">contact@toolsbracker.com</a> with the subject line &quot;CCPA Request.&quot;
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>7. Children&apos;s Privacy</h2>
            <p>
              ToolsBracker does not knowingly collect personal information from children under the age of 13 (or under 16 in the EEA). If you believe a child has provided us with personal information, contact us immediately and we will take steps to delete it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>8. Data Security</h2>
            <p>
              The site is served over HTTPS. Since we do not store personal data on our own servers, exposure risk is minimal. Third-party services we use maintain their own security practices as documented in their respective privacy policies.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be reflected by the &quot;Last updated&quot; date at the top of this page. Continued use of the site after changes constitutes your acceptance of the revised policy.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>10. Contact Us</h2>
            <p>
              Questions about this Privacy Policy? Reach us at{' '}
              <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline font-medium">contact@toolsbracker.com</a>. We aim to respond within 5 business days.
            </p>
          </section>

        </article>
      </main>
      <Footer />
    </>
  )
}

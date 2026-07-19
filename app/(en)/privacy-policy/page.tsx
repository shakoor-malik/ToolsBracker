import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'ToolsBracker Privacy Policy — what data we collect, cookies, analytics, leaderboards, advertising, GDPR, and CCPA rights.',
  alternates: { canonical: 'https://toolsbracker.com/privacy-policy' },
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'July 19, 2026'

const h2Style = { fontFamily: 'var(--font-space-grotesk)' }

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
            <h1 className="text-4xl font-bold text-[#1a1a2e] mb-3" style={h2Style}>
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
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>1. Test Results Stay in Your Browser by Default</h2>
            <p className="mb-3">
              The benchmarking tools on ToolsBracker — the CPS Test, Reaction Time Test, Typing Speed Test, and all other interactive tests — run entirely in your browser. By default, <strong>your results are not sent to our servers</strong>. Your scores and personal bests are saved only in your browser&apos;s local storage on your own device, so you can track improvement between sessions. Clearing your browser data removes them. No keystroke logging occurs at any point during testing, and no account is required.
            </p>
            <p>
              The one exception is optional: if you choose to submit a score to a public leaderboard, the data you enter is stored on our servers as described in Section 2. If you never press &quot;Submit Score&quot;, nothing leaves your browser.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>2. Leaderboard Submissions (Optional)</h2>
            <p className="mb-3">When you voluntarily submit a score to a leaderboard, we store:</p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>The display name you enter (please do not use your real full name)</li>
              <li>The country you select (or the one auto-detected from your IP address at country level)</li>
              <li>Your score, the test it belongs to, and the test duration</li>
              <li>A random session identifier stored in your browser&apos;s local storage, used only for rate limiting and spam prevention — it is not linked to your identity</li>
            </ul>
            <p className="mb-3">
              Your display name, country flag, and score appear publicly on that tool&apos;s leaderboard. This data is stored in our database hosted by <strong>Supabase</strong>. We do not collect your email address, real name, or precise location through leaderboards.
            </p>
            <p>
              To have a leaderboard entry removed, email us at <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline">contact@toolsbracker.com</a> with the tool, display name, and approximate submission date.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>3. Contact Form</h2>
            <p>
              If you use our <Link href="/contact" className="text-[#667eea] hover:underline">contact form</Link>, we store the name, email address, subject, and message you provide in our database (hosted by Supabase) so we can read and reply to your message. We use this information only to respond to you. We do not add you to any mailing list and we do not share this data with third parties. You can request deletion of your contact submissions at any time.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>4. Information Collected Automatically</h2>
            <p className="mb-3">When you visit ToolsBracker, standard web server and analytics tools may collect:</p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li>Your browser type and version</li>
              <li>The pages you visit and how long you spend on them</li>
              <li>Your approximate geographic region derived from your IP address (country or city level, not precise location)</li>
              <li>The device type (desktop, mobile, tablet) and operating system</li>
              <li>Referral source (e.g., search engine or another website that linked to us)</li>
            </ul>
            <p>
              This data is aggregated and we cannot identify you personally from it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>5. Analytics, Cookies, and Local Storage</h2>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Google Analytics</h3>
            <p className="mb-4">
              We use Google Analytics 4 to understand how the site is used (pages visited, approximate location, device type). Google Analytics sets cookies to distinguish visitors. You can learn how Google uses this data at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">policies.google.com/technologies/partner-sites</a> and opt out with the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Google Analytics opt-out browser add-on</a>.
            </p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Vercel Analytics &amp; Speed Insights</h3>
            <p className="mb-4">
              Our hosting provider Vercel collects anonymous, aggregated performance and usage metrics. Vercel Analytics does not use cookies and does not track you across other websites.
            </p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Grow by Mediavine (Journey)</h3>
            <p className="mb-4">
              We use the Grow engagement framework by Mediavine, which may set identifiers to remember preferences and measure engagement. See the <a href="https://www.mediavine.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Mediavine Privacy Policy</a> for details.
            </p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Local Storage</h3>
            <p className="mb-4">
              We use your browser&apos;s local storage (not cookies) to save your personal best scores and a random session identifier used for leaderboard rate limiting. This data stays on your device and can be removed by clearing your browser data.
            </p>

            <h3 className="font-semibold text-[#1a1a2e] mb-2">Advertising Cookies (Google AdSense)</h3>
            <p className="mb-3">
              We may display advertisements served by Google AdSense. When ads are shown, Google and its partners use advertising cookies to serve ads based on your visits to this site and other sites on the internet. You can opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Google Ads Settings</a>, and learn more in the <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Google advertising technologies policy</a>.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>6. Third-Party Services</h2>
            <p className="mb-3">We integrate the following third-party services, each governed by their own privacy policies:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google Analytics</strong> — usage analytics. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Google AdSense</strong> — advertising (when ads are displayed). <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Vercel</strong> — hosting, analytics, and performance monitoring. <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Supabase</strong> — database hosting for leaderboard entries and contact form submissions. <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
              <li><strong>Mediavine (Grow / Journey)</strong> — engagement framework. <a href="https://www.mediavine.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">Privacy Policy</a></li>
            </ul>
            <p className="mt-3">
              Web fonts are self-hosted and served from our own domain — no font requests are sent to Google or any other third party.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>7. Affiliate Links</h2>
            <p>
              Some pages contain affiliate links to training hardware, clearly labeled as such. If you buy through those links we may earn a commission at no extra cost to you. Clicking an affiliate link takes you to the merchant&apos;s site, where their privacy policy applies. We do not receive any personal information about your purchase beyond aggregate commission reporting.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>8. GDPR Rights (European Users)</h2>
            <p className="mb-3">If you are located in the European Economic Area (EEA), you have the following rights under the General Data Protection Regulation:</p>
            <ul className="list-disc pl-6 space-y-2 mb-3">
              <li><strong>Right to access</strong> — request a copy of any personal data we hold about you.</li>
              <li><strong>Right to rectification</strong> — request correction of inaccurate data.</li>
              <li><strong>Right to erasure</strong> — request deletion of your personal data (e.g., leaderboard entries or contact submissions).</li>
              <li><strong>Right to restrict processing</strong> — ask us to limit how we process your data.</li>
              <li><strong>Right to data portability</strong> — receive your data in a structured, machine-readable format.</li>
              <li><strong>Right to object</strong> — object to processing of your data, including for direct marketing.</li>
            </ul>
            <p>
              For data we hold directly (leaderboard entries, contact submissions), email us at <a href="mailto:contact@toolsbracker.com" className="text-[#667eea] hover:underline">contact@toolsbracker.com</a>. For data held by our third-party processors (Google, Vercel, Supabase, Mediavine), you may also exercise rights directly with those providers.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>9. CCPA Rights (California Users)</h2>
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
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>10. Children&apos;s Privacy</h2>
            <p>
              ToolsBracker does not knowingly collect personal information from children under the age of 13 (or under 16 in the EEA). The leaderboard and contact form are not directed at children. If you believe a child has provided us with personal information, contact us immediately and we will take steps to delete it.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>11. Data Security</h2>
            <p>
              The site is served over HTTPS. The limited personal data we store (leaderboard names and contact submissions) is held in access-controlled databases. Third-party services we use maintain their own security practices as documented in their respective privacy policies.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>12. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be reflected by the &quot;Last updated&quot; date at the top of this page. Continued use of the site after changes constitutes your acceptance of the revised policy.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-4" style={h2Style}>13. Contact Us</h2>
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

import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import ContactForm from '@/components/ui/ContactForm'
import SocialLinks from '@/components/ui/SocialLinks'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the ToolsBracker team. For questions, bug reports, or business enquiries, use the form or email contact@toolsbracker.com.',
  alternates: { canonical: 'https://toolsbracker.com/contact' },
  robots: { index: true, follow: true },
}

export default function ContactPage() {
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
              <span className="text-[#1a1a2e] font-medium" aria-current="page">Contact Us</span>
            </nav>
            <h1 className="text-4xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Contact Us
            </h1>
            <p className="text-[#4a5568] text-lg max-w-[560px]">
              Have a question, spotted a bug, or want to work with us? Fill in the form and we&apos;ll get back to you within 5 business days.
            </p>
          </div>
        </section>

        <div className="max-w-[860px] mx-auto px-6 md:px-8 py-12">
          <div className="grid md:grid-cols-[1fr_320px] gap-10">

            {/* Form — left / top on mobile */}
            <section aria-labelledby="form-heading">
              <h2 id="form-heading" className="text-xl font-bold text-[#1a1a2e] mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                Send a Message
              </h2>
              <ContactForm />
            </section>

            {/* Contact info — right / bottom on mobile */}
            <aside className="flex flex-col gap-5">
              <h2 className="text-xl font-bold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                Direct Contact
              </h2>

              <div className="flex items-start gap-4 p-5 bg-[#f8f9ff] rounded-2xl border border-[#e2e8f0]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white flex-shrink-0 shadow-[0_4px_14px_rgba(102,126,234,0.25)]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 7l10 7 10-7" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#718096] mb-0.5">Email</div>
                  <a href="mailto:contact@toolsbracker.com" className="font-semibold text-[#667eea] hover:underline text-sm">
                    contact@toolsbracker.com
                  </a>
                  <p className="text-xs text-[#718096] mt-1">Reply within 5 business days</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-[#f8f9ff] rounded-2xl border border-[#e2e8f0]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white flex-shrink-0 shadow-[0_4px_14px_rgba(102,126,234,0.25)]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#718096] mb-0.5">Location</div>
                  <div className="font-semibold text-[#1a1a2e] text-sm">Pindi Gheb, Punjab</div>
                  <div className="text-xs text-[#718096] mt-0.5">Pakistan</div>
                </div>
              </div>

              {/* Owner */}
              <div className="p-5 bg-white rounded-2xl border border-[#e2e8f0]">
                <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#718096] mb-3">Site Owner</div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    AS
                  </div>
                  <div>
                    <div className="font-bold text-[#1a1a2e] text-sm">Abdul Shakoor</div>
                    <div className="text-xs text-[#4a5568]">Developer &amp; Motion Designer</div>
                  </div>
                </div>
              </div>

              {/* Privacy note */}
              <div className="rounded-xl bg-[#f8f9ff] border border-[#e2e8f0] p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <p className="text-xs text-[#4a5568] leading-relaxed">
                  We only use your contact details to reply to your message. See our{' '}
                  <Link href="/privacy-policy" className="text-[#667eea] hover:underline">Privacy Policy</Link>.
                </p>
              </div>

              {/* Social media */}
              <div className="p-5 bg-[#f8f9ff] rounded-2xl border border-[#e2e8f0]">
                <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#718096] mb-3">
                  Or find us on social media
                </div>
                <SocialLinks />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'

type State = 'idle' | 'submitting' | 'success' | 'error'

const SUBJECTS = [
  'General Question',
  'Bug Report',
  'Feature Request',
  'Business Enquiry',
  'GDPR / CCPA Request',
  'Other',
]

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#1a1a2e] text-sm placeholder:text-[#a0aec0] focus:outline-none focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 transition-all'

export default function ContactForm() {
  const [state, setState] = useState<State>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')
    setErrorMsg('')

    const form = e.currentTarget
    const payload = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
      subject: (form.elements.namedItem('subject') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!res.ok) {
        setErrorMsg(json.error ?? 'Something went wrong. Please email us directly.')
        setState('error')
        return
      }
      setState('success')
      form.reset()
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-bold text-[#1a1a2e] text-lg mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          Message received!
        </h3>
        <p className="text-sm text-[#4a5568]">
          We&apos;ll get back to you within 5 business days at the email you provided.
        </p>
        <button
          onClick={() => setState('idle')}
          className="mt-5 text-sm text-[#667eea] hover:underline font-medium"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-[#4a5568] uppercase tracking-wide mb-1.5">
              Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              placeholder="Your name"
              className={inputCls}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-[#4a5568] uppercase tracking-wide mb-1.5">
              Email <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              className={inputCls}
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#4a5568] uppercase tracking-wide mb-1.5">
            Subject <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            className={inputCls}
          >
            <option value="" disabled>Select a topic</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-[#4a5568] uppercase tracking-wide mb-1.5">
            Message <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Describe your question or issue in as much detail as possible..."
            className={`${inputCls} resize-none`}
          />
        </div>

        {/* GDPR consent */}
        <div className="flex items-start gap-3 p-4 bg-[#f8f9ff] rounded-xl border border-[#e2e8f0]">
          <input
            id="contact-gdpr"
            name="gdpr"
            type="checkbox"
            required
            className="mt-0.5 w-4 h-4 rounded border-[#e2e8f0] accent-[#667eea] cursor-pointer flex-shrink-0"
          />
          <label htmlFor="contact-gdpr" className="text-xs text-[#4a5568] leading-relaxed cursor-pointer">
            I agree to the processing of my personal data (name and email) to handle this enquiry, as described in the{' '}
            <Link href="/privacy-policy" className="text-[#667eea] hover:underline font-medium" target="_blank">
              Privacy Policy
            </Link>
            . <span className="text-red-500" aria-hidden="true">*</span>
          </label>
        </div>

        {state === 'error' && errorMsg && (
          <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={state === 'submitting'}
          className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-bold text-sm uppercase tracking-wider py-3.5 rounded-xl shadow-[0_4px_14px_rgba(102,126,234,0.35)] hover:shadow-[0_6px_20px_rgba(102,126,234,0.5)] hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
        >
          {state === 'submitting' ? 'Sending…' : 'Send Message'}
        </button>
      </div>
    </form>
  )
}

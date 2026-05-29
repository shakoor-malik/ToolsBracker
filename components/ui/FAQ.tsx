'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'What is a CPS test?',
    a: 'A CPS (Clicks Per Second) test measures how many times you can click your mouse button within a set time period. It\'s commonly used by gamers to benchmark their clicking speed and technique.',
  },
  {
    q: 'How do I improve my click speed?',
    a: 'Practice regularly with the CPS Test, try different clicking techniques like jitter clicking or butterfly clicking, ensure your mouse has a fast polling rate, and keep your wrist relaxed while clicking.',
  },
  {
    q: 'What is a good reaction time?',
    a: 'The average human reaction time is around 200-250ms. Competitive gamers typically achieve 150-200ms. Under 150ms is considered elite. Our Reaction Time Test measures this precisely.',
  },
  {
    q: 'Are these tools free?',
    a: 'Yes, all 33 tools on ToolsBracker are completely free to use forever. No hidden costs, no premium tier, no advertisements that block usage.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No account is required. Open the page, click a tool, and start testing immediately. We don\'t collect personal data or require any sign-up.',
  },
  {
    q: 'What is WPM in typing speed?',
    a: 'WPM stands for Words Per Minute — the standard measurement of typing speed. The average typist scores 40-60 WPM. Touch typists typically achieve 70-90 WPM. Professional typists can exceed 100 WPM.',
  },
  {
    q: 'How accurate are these tests?',
    a: 'Our tests use high-precision browser performance APIs (performance.now()) for millisecond accuracy. Results may vary slightly across devices and browsers due to hardware differences.',
  },
  {
    q: 'Do these tools work on mobile?',
    a: 'Most tools work on mobile devices. Some tests like CPS are optimized for mouse use but can be adapted to touch. Keyboard-based tools work best on devices with physical keyboards.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[860px] mx-auto px-6 md:px-8">
        <h2
          className="font-bold text-center text-[28px] text-[#1a1a2e] mb-10"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={cn(
                'border rounded-2xl overflow-hidden transition-all',
                open === i ? 'border-[#667eea]/40 shadow-[0_4px_20px_rgba(102,126,234,0.1)]' : 'border-[#e2e8f0]'
              )}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#f8f9ff] transition-colors"
                aria-expanded={open === i}
              >
                <span className="font-semibold text-[15px] text-[#1a1a2e]">{faq.q}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={cn('flex-shrink-0 text-[#667eea] transition-transform duration-200', open === i ? 'rotate-180' : '')}
                  aria-hidden="true"
                >
                  <path d="M3 6l5 5 5-5" />
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-[#4a5568] leading-relaxed border-t border-[#f0f4ff] pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { HOMEPAGE_FAQS } from '@/lib/homepage-faqs'

// Server component: every answer is rendered into the initial HTML (inside a
// native <details>) so crawlers and AI see the full text without running JS.
// <details> stays collapsible without any client-side state.
export default function FAQ() {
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
          {HOMEPAGE_FAQS.map((faq, i) => (
            <details
              key={i}
              className="group border border-[#e2e8f0] rounded-2xl overflow-hidden open:border-[#667eea]/40 open:shadow-[0_4px_20px_rgba(102,126,234,0.1)]"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none hover:bg-[#f8f9ff] transition-colors">
                <span className="font-semibold text-[15px] text-[#1a1a2e]">{faq.q}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="flex-shrink-0 text-[#667eea] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <path d="M3 6l5 5 5-5" />
                </svg>
              </summary>
              <div className="px-6 pb-5 text-sm text-[#4a5568] leading-relaxed border-t border-[#f0f4ff] pt-4">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

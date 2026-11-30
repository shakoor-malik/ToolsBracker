'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function AChampsTipBox() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('TOOLSBRACKER10').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-4 rounded-xl border border-[#667eea]/25 bg-[#f0f4ff] p-3.5 flex gap-3 items-start">
      <div className="shrink-0 mt-0.5">
        <Image
          src="/images/rox-partner.webp"
          alt="A-Champs ROX reaction sensors"
          width={400}
          height={200}
          loading="lazy"
          className="rounded-lg object-cover w-[72px] h-[44px]"
        />
      </div>
      <div className="flex flex-col gap-1.5 min-w-0">
        <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#667eea]">Hardware Tip · Affiliate</span>
        <p className="text-[13px] text-[#4a5568] leading-relaxed">
          Physical training with{' '}
          <a
            href="https://a-champs.com?sca_ref=11206237.kUOeLuEMXfA1ZW"
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="text-[#667eea] font-medium hover:underline"
          >
            A-Champs ROX sensors
          </a>{' '}
          develops reaction speed faster than screen-only drills. Affiliate link — we may earn a commission at no extra cost to you.
        </p>
        <button
          onClick={handleCopy}
          aria-label="TOOLSBRACKER10 — copy discount code"
          className="self-start flex items-center gap-1.5 text-[12px] font-semibold text-[#667eea] hover:text-[#5a6fd8] transition-colors mt-0.5"
        >
          {copied ? (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              10% off — TOOLSBRACKER10
            </>
          )}
        </button>
      </div>
    </div>
  )
}

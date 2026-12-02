'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function AChampsProCard({ locale = 'en' }: { locale?: 'en' | 'es' | 'pt' }) {
  const [copied, setCopied] = useState(false)
  const isPt = locale === 'pt'
  const L = isPt
    ? {
        partner: 'Parceiro afiliado',
        alt: 'Sensores de treino de reação ROX da A-Champs',
        title: 'Leve o treino para fora da tela',
        desc: 'Sensores de reação de elite usados por clubes profissionais. Use o código abaixo para 10% de desconto no seu pedido.',
        copyAria: 'TOOLSBRACKER10 — copiar código de desconto',
        copied: 'Copiado!',
        shop: 'Comprar sensores ROX',
        disclosure: 'Link de afiliado: se você comprar por ele, podemos ganhar uma comissão sem custo extra para você.',
      }
    : {
        partner: 'Affiliate Partner',
        alt: 'ROX reaction time training sensors by A-Champs',
        title: 'Take Your Training Off-Screen',
        desc: 'Elite reaction sensors used by professional clubs. Use code below for 10% off your order.',
        copyAria: 'TOOLSBRACKER10 — copy discount code',
        copied: 'Copied!',
        shop: 'Shop ROX Sensors',
        disclosure: 'Affiliate link — if you buy through it, we may earn a commission at no extra cost to you.',
      }

  const handleCopy = () => {
    navigator.clipboard.writeText('TOOLSBRACKER10').catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#667eea]/30 bg-[#1a1a2e] overflow-hidden">
      <div className="px-5 pt-4 pb-0 flex items-center gap-2">
        <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#a5b4fc]">{L.partner}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#667eea] animate-pulse" aria-hidden="true" />
      </div>
      <div className="flex flex-col sm:flex-row gap-5 p-5">
        <div className="shrink-0">
          <Image
            src="/images/rox-partner.webp"
            alt={L.alt}
            width={400}
            height={200}
            loading="lazy"
            className="rounded-xl object-cover w-full sm:w-[200px] h-[110px]"
          />
        </div>
        <div className="flex flex-col justify-center gap-3">
          <div>
            <p
              className="text-white font-bold text-[15px] leading-snug"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {L.title}
            </p>
            <p className="text-[#cbd5e0] text-[13px] leading-relaxed mt-1.5">
              {L.desc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopy}
              aria-label={L.copyAria}
              className="flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-lg bg-[#667eea]/15 border border-[#667eea]/40 text-[#a5b4fc] text-[12px] font-bold tracking-wide hover:bg-[#667eea]/25 transition-colors"
            >
              {copied ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {L.copied}
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                  TOOLSBRACKER10
                </>
              )}
            </button>
            <a
              href="https://a-champs.com?sca_ref=11206237.kUOeLuEMXfA1ZW"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#667eea] text-white font-semibold text-[13px] hover:bg-[#5a6fd8] transition-colors"
            >
              {L.shop}
            </a>
          </div>
          <p className="text-[#9aa4ba] text-[11px] leading-relaxed">
            {L.disclosure}
          </p>
        </div>
      </div>
    </div>
  )
}

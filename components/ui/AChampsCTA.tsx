import Image from 'next/image'

export default function AChampsCTA() {
  return (
    <div className="w-full rounded-2xl border border-[#667eea]/50 bg-[#1a1a2e] p-4 flex flex-col sm:flex-row gap-4 items-center">
      <div className="shrink-0 w-full sm:w-auto">
        <Image
          src="/images/rox-partner.webp"
          alt="ROX reaction time training sensors by A-Champs"
          width={400}
          height={200}
          loading="lazy"
          className="rounded-xl object-cover w-full sm:w-[160px] h-[100px]"
        />
      </div>
      <div className="flex flex-col gap-2 text-center sm:text-left w-full sm:w-auto">
        <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#a0aec0]">Affiliate Partner</p>
        <p className="text-white font-bold text-sm leading-snug">Take Your Training Off-Screen</p>
        <p className="text-[#a0aec0] text-xs leading-relaxed">
          Elite reaction sensors used by professional clubs. Use code{' '}
          <span className="text-[#667eea] font-semibold">TOOLSBRACKER10</span> for 10% off.
        </p>
        <a
          href="https://a-champs.com?sca_ref=11206237.kUOeLuEMXfA1ZW"
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="self-center sm:self-start mt-1 px-4 py-2 rounded-xl bg-[#667eea] text-white font-semibold text-sm hover:bg-[#5a6fd8] transition-colors"
        >
          Shop ROX Sensors
        </a>
        <p className="text-[#718096] text-[10px] leading-relaxed">
          Affiliate link — if you buy through it, we may earn a commission at no extra cost to you.
        </p>
      </div>
    </div>
  )
}

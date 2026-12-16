import Link from 'next/link'
import SocialLinks from '@/components/ui/SocialLinks'

interface FooterProps {
  locale?: 'en' | 'es'
}

export default function Footer({ locale = 'en' }: FooterProps) {
  const year = new Date().getFullYear()
  const isEs = locale === 'es'
  const base = isEs ? '/es' : ''

  const popularTools = isEs
    ? [
        { label: 'CPS Test', href: '/es/cps-test' },
        { label: 'Tiempo de Reacción', href: '/es/reaction-time' },
        { label: 'Velocidad de Escritura', href: '/es/typing-speed' },
        { label: 'Entrenador de Puntería', href: '/es/aim-trainer' },
        { label: 'Test de Memoria', href: '/es/number-memory' },
      ]
    : [
        { label: 'CPS Test', href: '/cps-test' },
        { label: 'Reaction Time', href: '/reaction-time' },
        { label: 'Typing Speed', href: '/typing-speed' },
        { label: 'Aim Trainer', href: '/aim-trainer' },
        { label: 'Memory Test', href: '/number-memory' },
      ]

  // Only the four indexed hubs (vision/audio/fun are noindexed in AdSense Phase 2).
  const categories = [
    { label: isEs ? 'Pruebas de Clic' : 'Click Tests', href: '/click-tests' },
    { label: isEs ? 'Pruebas de Reacción' : 'Reaction Tests', href: '/reaction-tests' },
    { label: isEs ? 'Pruebas de Memoria' : 'Memory Tests', href: '/memory-tests' },
    { label: isEs ? 'Pruebas de Escritura' : 'Typing Tests', href: '/typing-tests' },
  ]

  return (
    <footer className="bg-[#f8f9ff] border-t border-[#e2e8f0] pt-10 pb-6">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap gap-10 justify-between mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-[280px]">
            <Link href={isEs ? '/es' : '/'} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-sm shadow-[0_4px_14px_rgba(102,126,234,0.25)]" aria-hidden="true">
                TB
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  ToolsBracker
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4338ca]">
                  {isEs ? 'Pon a Prueba tus Límites' : 'Test Your Limits'}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#4a5568] leading-relaxed">
              {isEs
                ? 'Herramientas gratuitas para jugadores. Sin descarga, sin registro.'
                : 'Free browser tools for gamers. No download, no sign-up, no limits.'}
            </p>
            {/* Language switcher — Spanish→English only; the English site does
                not promote the paused /es section (AdSense Phase 2). */}
            {isEs && (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#667eea] hover:text-[#764ba2] transition-colors w-fit"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                View site in English
              </Link>
            )}
          </div>

          {/* Popular tools */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {isEs ? 'Herramientas Populares' : 'Popular Tools'}
            </div>
            {popularTools.map((t) => (
              <Link key={t.label} href={t.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {t.label}
              </Link>
            ))}
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {isEs ? 'Categorías' : 'Categories'}
            </div>
            {categories.map((l) => (
              <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Site links */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {isEs ? 'Sitio' : 'Site'}
            </div>
            {[
              { label: isEs ? 'Inicio' : 'Home', href: isEs ? '/es' : '/' },
              { label: isEs ? 'Todas las Herramientas' : 'All Tools', href: isEs ? '/es#herramientas' : '/#tools' },
              ...(!isEs ? [{ label: 'Features', href: '/#features' }] : []),
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {isEs ? 'Recursos' : 'Resources'}
            </div>
            {[
              { label: 'Chrome Extension', href: 'https://chromewebstore.google.com/detail/ngmbbbglkpkknhjbkiidpdlibgebkema', external: true },
              ...(!isEs ? [
                { label: 'About Us', href: '/about', external: false },
                { label: 'Contact', href: '/contact', external: false },
                { label: 'Blog', href: '/blog', external: false },
              ] : []),
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              Legal
            </div>
            {[
              { label: isEs ? 'Política de Privacidad' : 'Privacy Policy', href: '/privacy-policy' },
              { label: isEs ? 'Términos de Servicio' : 'Terms of Service', href: '/terms-of-service' },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-5 border-t border-[#e2e8f0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4a5568]">
          <span>© {year} ToolsBracker — {isEs ? 'Pon a Prueba tus Límites' : 'Test Your Limits'}</span>
          <SocialLinks />
          <span>{isEs ? 'Hecho para jugadores · 100% gratis · Funciona sin conexión' : 'Built for gamers · 100% free · Works offline once loaded'}</span>
        </div>
      </div>
    </footer>
  )
}

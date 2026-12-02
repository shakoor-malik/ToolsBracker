import Link from 'next/link'
import SocialLinks from '@/components/ui/SocialLinks'

interface FooterProps {
  locale?: 'en' | 'es' | 'pt'
}

export default function Footer({ locale = 'en' }: FooterProps) {
  const year = new Date().getFullYear()
  const isEs = locale === 'es'
  const isPt = locale === 'pt'

  const tagline = isPt ? 'Teste Seus Limites' : isEs ? 'Pon a Prueba tus Límites' : 'Test Your Limits'

  const popularTools = isPt
    ? [
        { label: 'Teste de CPS', href: '/pt/teste-de-cps' },
        { label: 'Teste de Reação', href: '/pt/teste-de-tempo-de-reacao' },
        { label: 'Treino de Mira', href: '/pt/treino-de-mira' },
        { label: 'Teste de Digitação', href: '/pt/teste-de-digitacao' },
        { label: 'Teste de Barra de Espaço', href: '/pt/teste-de-barra-de-espaco' },
      ]
    : isEs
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

  // English category hubs have no pt-BR twin, so the pt footer omits the
  // Categories column rather than linking out to English pages.
  const categories = [
    { label: isEs ? 'Pruebas de Clic' : 'Click Tests', href: '/click-tests' },
    { label: isEs ? 'Pruebas de Reacción' : 'Reaction Tests', href: '/reaction-tests' },
    { label: isEs ? 'Pruebas de Memoria' : 'Memory Tests', href: '/memory-tests' },
    { label: isEs ? 'Pruebas de Escritura' : 'Typing Tests', href: '/typing-tests' },
    { label: isEs ? 'Pruebas de Visión' : 'Vision Tests', href: '/vision-tests' },
  ]

  const tr = {
    blurb: isPt
      ? 'Ferramentas grátis para gamers. Sem download, sem cadastro.'
      : isEs
      ? 'Herramientas gratuitas para jugadores. Sin descarga, sin registro.'
      : 'Free browser tools for gamers. No download, no sign-up, no limits.',
    popular: isPt ? 'Ferramentas Populares' : isEs ? 'Herramientas Populares' : 'Popular Tools',
    categories: isEs ? 'Categorías' : 'Categories',
    site: isPt ? 'Site' : isEs ? 'Sitio' : 'Site',
    home: isPt ? 'Início' : isEs ? 'Inicio' : 'Home',
    allTools: isPt ? 'Todas as Ferramentas' : isEs ? 'Todas las Herramientas' : 'All Tools',
    resources: isPt ? 'Recursos' : isEs ? 'Recursos' : 'Resources',
    privacy: isPt ? 'Política de Privacidade' : isEs ? 'Política de Privacidad' : 'Privacy Policy',
    terms: isPt ? 'Termos de Serviço' : isEs ? 'Términos de Servicio' : 'Terms of Service',
    bottomRight: isPt
      ? 'Feito para gamers · 100% grátis · Funciona offline depois de carregar'
      : isEs
      ? 'Hecho para jugadores · 100% gratis · Funciona sin conexión'
      : 'Built for gamers · 100% free · Works offline once loaded',
  }

  const homeHref = isPt ? '/pt' : isEs ? '/es' : '/'
  const allToolsHref = isPt ? '/pt#ferramentas' : isEs ? '/es#herramientas' : '/#tools'

  // 3-way language switcher (hubs only, from the footer).
  const langLinks = [
    { code: 'en', label: 'English', href: '/' },
    { code: 'es', label: 'Español', href: '/es' },
    { code: 'pt', label: 'Português', href: '/pt' },
  ].filter((l) => l.code !== locale)

  return (
    <footer className="bg-[#f8f9ff] border-t border-[#e2e8f0] pt-10 pb-6">
      <div className="max-w-[1300px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap gap-10 justify-between mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-[280px]">
            <Link href={homeHref} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-sm shadow-[0_4px_14px_rgba(102,126,234,0.25)]" aria-hidden="true">
                TB
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  ToolsBracker
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4338ca]">
                  {tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#4a5568] leading-relaxed">{tr.blurb}</p>
            {/* Language switcher */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {langLinks.map((l) => (
                <a
                  key={l.code}
                  href={l.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#667eea] hover:text-[#764ba2] transition-colors w-fit"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Popular tools */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {tr.popular}
            </div>
            {popularTools.map((t) => (
              <Link key={t.label} href={t.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {t.label}
              </Link>
            ))}
          </div>

          {/* Categories — omitted on pt (no Portuguese category hubs) */}
          {!isPt && (
            <div className="flex flex-col gap-2.5">
              <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
                {tr.categories}
              </div>
              {categories.map((l) => (
                <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          )}

          {/* Site links */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {tr.site}
            </div>
            {[
              { label: tr.home, href: homeHref },
              { label: tr.allTools, href: allToolsHref },
              ...(!isEs && !isPt ? [{ label: 'Features', href: '/#features' }] : []),
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-2.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#4a5568] mb-1">
              {tr.resources}
            </div>
            {[
              { label: 'Chrome Extension', href: 'https://chromewebstore.google.com/detail/ngmbbbglkpkknhjbkiidpdlibgebkema', external: true },
              ...(!isEs && !isPt ? [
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
              { label: tr.privacy, href: '/privacy-policy' },
              { label: tr.terms, href: '/terms-of-service' },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[15px] text-[#4a5568] hover:text-[#667eea] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-5 border-t border-[#e2e8f0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4a5568]">
          <span>© {year} ToolsBracker — {tagline}</span>
          <SocialLinks />
          <span>{tr.bottomRight}</span>
        </div>
      </div>
    </footer>
  )
}

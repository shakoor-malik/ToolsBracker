import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import { TOOLS, CATEGORIES, ES_INDEXED_TOOLS } from '@/lib/constants'
import { TOOL_DESCS_ES as TOOL_DESCS_LIB } from '@/lib/tool-content-es'

export const metadata: Metadata = {
  title: 'ToolsBracker — Pruebas Gratuitas de Velocidad y Habilidad',
  description: 'Pon a prueba tus habilidades con herramientas gratuitas: CPS test, tiempo de reacción, velocidad de escritura, entrenador de puntería y más. Sin descarga, sin registro.',
  // Spanish is paused for search during the AdSense fix (owner decision,
  // Phase 2). The page stays live for direct visitors but is noindex, follow
  // and out of the hreflang cluster.
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://toolsbracker.com/es',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://toolsbracker.com/es',
    title: 'ToolsBracker — Pruebas Gratuitas de Velocidad y Habilidad',
    description: 'Pon a prueba tus habilidades con herramientas gratuitas. Sin descarga, sin registro.',
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

const CATEGORY_LABELS_ES: Record<string, string> = {
  all: 'Todo',
  click: 'Pruebas de Clic',
  reaction: 'Reacción y Velocidad',
  keyboard: 'Teclado',
  memory: 'Memoria y Cerebro',
  vision: 'Visión',
  audio: 'Audio',
  games: 'Minijuegos',
  fun: 'Pruebas Divertidas',
}

const TOOL_DESCS_ES = TOOL_DESCS_LIB

const TOOL_NAMES_ES: Record<string, string> = {
  'cps-test': 'CPS Test',
  'spacebar-test': 'Test de Espaciadora',
  'double-click-test': 'Test de Doble Clic',
  'right-click-test': 'Test de Clic Derecho',
  'jitter-click-test': 'Jitter Click Test',
  'drag-click-test': 'Drag Click Test',
  'reaction-time': 'Test de Tiempo de Reacción',
  'aim-trainer': 'Entrenador de Puntería',
  'whack-a-mole': 'Whack-a-Mole',
  'apm-test': 'Test de APM',
  'typing-speed': 'Test de Velocidad de Escritura',
  'keyboard-test': 'Tester de Teclado',
  'key-reaction': 'Test de Reacción de Tecla',
  'number-memory': 'Test de Memoria de Números',
  'sequence-memory': 'Memoria de Secuencias',
  'verbal-memory': 'Test de Memoria Verbal',
  'chimp-test': 'Chimp Test',
  'mental-age-test': 'Test de Edad Mental',
  'color-blind-test': 'Test de Daltonismo',
  'color-hue-test': 'Test de Matiz de Color',
  'peripheral-vision': 'Test de Visión Periférica',
  'hearing-test': 'Test de Edad Auditiva',
  'headphone-test': 'Test de Auriculares',
  'microphone-test': 'Test de Micrófono',
  'coreball': 'Core Ball',
  'snake-game': 'Juego de la Serpiente',
  '2048-game': '2048',
  'memory-match': 'Memory Card Match',
  'math-speed-test': 'Test de Velocidad Matemática',
  'reading-speed': 'Test de Velocidad de Lectura',
  'time-perception': 'Test de Percepción del Tiempo',
  'scroll-speed': 'Test de Velocidad de Desplazamiento',
  'mouse-accuracy': 'Test de Precisión del Ratón',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ToolsBracker',
  url: 'https://toolsbracker.com/es',
  description: 'Herramientas gratuitas en el navegador para velocidad de clic, tiempo de reacción, escritura, memoria y más.',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Windows, macOS, Android, iOS',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  inLanguage: 'es',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: '¿Qué es un CPS test?', acceptedAnswer: { '@type': 'Answer', text: 'Un CPS test (Clics Por Segundo) mide cuántas veces puedes hacer clic con el ratón dentro de un período de tiempo establecido.' } },
    { '@type': 'Question', name: '¿Son gratuitas estas herramientas?', acceptedAnswer: { '@type': 'Answer', text: 'Sí, todas las herramientas de ToolsBracker son completamente gratuitas para siempre.' } },
    { '@type': 'Question', name: '¿Necesito crear una cuenta?', acceptedAnswer: { '@type': 'Answer', text: 'No. Abre la página, elige una herramienta y empieza a hacer pruebas de inmediato.' } },
  ],
}

export default function SpanishHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header locale="es" />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#6B73FF] text-white">
          <div className="max-w-[1300px] mx-auto px-6 md:px-8 py-16 md:py-24 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
              Herramientas activas
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-[1.1]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Pon a Prueba<br />
              <span className="text-yellow-300">tus Habilidades</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-8">
              Herramientas gratuitas en el navegador: velocidad de clic, tiempo de reacción, velocidad de escritura, memoria y más. Sin descarga, sin registro, resultados instantáneos.
            </p>
            <a
              href="#herramientas"
              className="inline-flex items-center gap-2 bg-white text-[#667eea] font-bold px-8 py-3.5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wider"
            >
              Ver Todas las Herramientas
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </a>
          </div>
        </section>

        {/* Tools grid */}
        <section id="herramientas" className="max-w-[1300px] mx-auto px-6 md:px-8 py-14">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-8" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Todas las Herramientas
          </h2>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {CATEGORIES.map((cat) => (
              <span
                key={cat.id}
                className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#f8f9ff] text-[#4a5568] border border-[#e2e8f0]"
              >
                {CATEGORY_LABELS_ES[cat.id] ?? cat.label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {TOOLS.map((tool) => (
              // Indexable Spanish pages link to /es; thin noindexed tools link to
              // their indexable English page so the indexed ES homepage never
              // points an internal link at a noindexed /es URL (Phase 3).
              <Link
                key={tool.id}
                href={ES_INDEXED_TOOLS.has(tool.id) ? `/es/${tool.id}` : `/${tool.id}`}
                className="group bg-white border border-[#e2e8f0] rounded-2xl p-5 hover:border-[#667eea] hover:shadow-[0_4px_20px_rgba(102,126,234,0.1)] transition-all"
              >
                <div className="text-3xl mb-3" aria-hidden="true">{tool.emoji}</div>
                <h3 className="font-semibold text-[#1a1a2e] group-hover:text-[#667eea] transition-colors text-sm mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {TOOL_NAMES_ES[tool.id] ?? tool.name}
                </h3>
                <p className="text-xs text-[#718096] leading-relaxed">{TOOL_DESCS_ES[tool.id] ?? tool.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ section */}
        <section className="bg-[#f8f9ff] border-t border-[#e2e8f0] py-14">
          <div className="max-w-[860px] mx-auto px-6 md:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-8" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Preguntas frecuentes
            </h2>
            <div className="space-y-6">
              {faqJsonLd.mainEntity.map((item) => (
                <div key={item.name} className="border-b border-[#e2e8f0] pb-6 last:border-0">
                  <h3 className="font-semibold text-[#1a1a2e] mb-2">{item.name}</h3>
                  <p className="text-[#4a5568] text-sm leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale="es" />
    </>
  )
}

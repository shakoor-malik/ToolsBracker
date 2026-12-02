import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import { PT_ID_TO_SLUG } from '@/lib/constants'
import { TOOL_DESCS_PT } from '@/lib/tool-content-pt'

export const metadata: Metadata = {
  title: 'Testes para Gamers: Ferramentas Grátis',
  description:
    'Testes grátis para gamers: velocidade de clique (CPS), tempo de reação, treino de mira, digitação e barra de espaço. Sem download, sem cadastro.',
  alternates: {
    canonical: 'https://toolsbracker.com/pt',
    languages: {
      'en': 'https://toolsbracker.com',
      'pt-BR': 'https://toolsbracker.com/pt',
      'x-default': 'https://toolsbracker.com',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://toolsbracker.com/pt',
    title: 'Testes para Gamers: Ferramentas Grátis',
    description: 'Teste sua velocidade de clique, reação, mira e digitação. Ferramentas grátis para gamers, sem cadastro.',
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

// The five pt-BR launch tools, in the order they appear on the hub.
const PT_TOOLS = [
  { id: 'cps-test', emoji: '🖱️', name: 'Teste de CPS' },
  { id: 'reaction-time', emoji: '⚡', name: 'Teste de Tempo de Reação' },
  { id: 'aim-trainer', emoji: '🎯', name: 'Treino de Mira' },
  { id: 'typing-speed', emoji: '⌨️', name: 'Teste de Digitação' },
  { id: 'spacebar-test', emoji: '␣', name: 'Teste de Barra de Espaço' },
]

const HUB_FAQS = [
  {
    q: 'As ferramentas são grátis?',
    a: 'São, todas as ferramentas do ToolsBracker são 100% grátis e funcionam direto no navegador. Não tem pegadinha, assinatura nem limite de uso.',
  },
  {
    q: 'Preciso criar uma conta?',
    a: 'Não precisa. É só abrir a página, escolher um teste e começar na hora. Você só digita um nome se quiser aparecer no ranking, e isso é opcional.',
  },
  {
    q: 'Funciona no celular?',
    a: 'Funciona. Os testes contam o toque na tela, então você pode testar sua velocidade de clique, reação e mira no celular do mesmo jeito que no computador.',
  },
  {
    q: 'Para que servem esses testes?',
    a: 'Eles medem habilidades que importam para quem joga: velocidade de clique, reflexo, mira, digitação e velocidade na barra de espaço. Dá para usar como aquecimento antes de jogar e para acompanhar a sua evolução.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'ToolsBracker',
  url: 'https://toolsbracker.com/pt',
  description: 'Ferramentas grátis no navegador para testar velocidade de clique, tempo de reação, mira e digitação.',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Windows, macOS, Android, iOS',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  inLanguage: 'pt-BR',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'pt-BR',
  mainEntity: HUB_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function PortugueseHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header locale="pt" />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#6B73FF] text-white">
          <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-14 md:py-20 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
              5 testes nativos em português
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-[1.1]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Testes para Gamers
            </h1>
            <p className="text-lg text-white/85 max-w-2xl mx-auto">
              Teste sua velocidade de clique, reflexo, mira e digitação direto no navegador. Grátis, sem download e sem cadastro, no PC e no celular.
            </p>
          </div>
        </section>

        {/* Tool cards */}
        <section id="ferramentas" className="max-w-[1100px] mx-auto px-6 md:px-8 py-12">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Escolha um teste
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PT_TOOLS.map((tool) => (
              <Link
                key={tool.id}
                href={`/pt/${PT_ID_TO_SLUG[tool.id]}`}
                className="group bg-white border border-[#e2e8f0] rounded-2xl p-6 hover:border-[#667eea] hover:shadow-[0_4px_20px_rgba(102,126,234,0.1)] transition-all"
              >
                <div className="text-4xl mb-3" aria-hidden="true">{tool.emoji}</div>
                <h3 className="font-semibold text-[#1a1a2e] group-hover:text-[#667eea] transition-colors text-lg mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {tool.name}
                </h3>
                <p className="text-sm text-[#718096] leading-relaxed">{TOOL_DESCS_PT[tool.id]}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Why use */}
        <section className="bg-[#f8f9ff] border-y border-[#e2e8f0] py-12">
          <div className="max-w-[1100px] mx-auto px-6 md:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Por que usar o ToolsBracker
            </h2>
            <p className="text-[#4a5568] leading-relaxed max-w-3xl">
              São testes feitos por quem joga, para quem joga. Todos funcionam igual no mouse e no toque do celular, carregam rápido e mostram o resultado na hora. Você pode usar como aquecimento antes de uma ranqueada, comparar com os amigos ou só acompanhar a sua evolução ao longo do tempo. Sem download, sem cadastro e sem limite.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-[860px] mx-auto px-6 md:px-8 py-12">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Perguntas frequentes
          </h2>
          <div className="space-y-5">
            {HUB_FAQS.map((f) => (
              <div key={f.q} className="border-b border-[#e2e8f0] pb-5 last:border-0">
                <h3 className="font-semibold text-[#1a1a2e] mb-2">{f.q}</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer locale="pt" />
    </>
  )
}

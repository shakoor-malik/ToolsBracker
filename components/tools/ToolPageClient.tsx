'use client'

import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { useState, useEffect, useCallback } from 'react'
import type { Tool } from '@/lib/types'
import { SCORE_CONFIG, getPersonalBest, countryToFlag } from '@/lib/leaderboard'
import { PT_ID_TO_SLUG } from '@/lib/constants'

const CPSTest = dynamic(() => import('@/components/tools/CPSTest'), { ssr: false })
const SpacebarTest = dynamic(() => import('@/components/tools/SpacebarTest'), { ssr: false })
const DoubleClickTest = dynamic(() => import('@/components/tools/DoubleClickTest'), { ssr: false })
const RightClickTest = dynamic(() => import('@/components/tools/RightClickTest'), { ssr: false })
const JitterClickTest = dynamic(() => import('@/components/tools/JitterClickTest'), { ssr: false })
const DragClickTest = dynamic(() => import('@/components/tools/DragClickTest'), { ssr: false })
const ReactionTimeTest = dynamic(() => import('@/components/tools/ReactionTimeTest'), { ssr: false })
const AimTrainer = dynamic(() => import('@/components/tools/AimTrainer'), { ssr: false })
const WhackAMole = dynamic(() => import('@/components/tools/WhackAMole'), { ssr: false })
const APMTest = dynamic(() => import('@/components/tools/APMTest'), { ssr: false })
const TypingSpeedTest = dynamic(() => import('@/components/tools/TypingSpeedTest'), { ssr: false })
const KeyboardTest = dynamic(() => import('@/components/tools/KeyboardTest'), { ssr: false })
const KeyReactionTest = dynamic(() => import('@/components/tools/KeyReactionTest'), { ssr: false })
const NumberMemoryTest = dynamic(() => import('@/components/tools/NumberMemoryTest'), { ssr: false })
const SequenceMemory = dynamic(() => import('@/components/tools/SequenceMemory'), { ssr: false })
const VerbalMemoryTest = dynamic(() => import('@/components/tools/VerbalMemoryTest'), { ssr: false })
const ChimpTest = dynamic(() => import('@/components/tools/ChimpTest'), { ssr: false })
const MentalAgeTest = dynamic(() => import('@/components/tools/MentalAgeTest'), { ssr: false })
const ColorBlindTest = dynamic(() => import('@/components/tools/ColorBlindTest'), { ssr: false })
const ColorHueTest = dynamic(() => import('@/components/tools/ColorHueTest'), { ssr: false })
const PeripheralVisionTest = dynamic(() => import('@/components/tools/PeripheralVisionTest'), { ssr: false })
const HearingTest = dynamic(() => import('@/components/tools/HearingTest'), { ssr: false })
const HeadphoneTest = dynamic(() => import('@/components/tools/HeadphoneTest'), { ssr: false })
const MicrophoneTest = dynamic(() => import('@/components/tools/MicrophoneTest'), { ssr: false })
const SnakeGame = dynamic(() => import('@/components/tools/SnakeGame'), { ssr: false })
const Game2048 = dynamic(() => import('@/components/tools/Game2048'), { ssr: false })
const CoreBall = dynamic(() => import('@/components/tools/CoreBall'), { ssr: false })
const MemoryMatch = dynamic(() => import('@/components/tools/MemoryMatch'), { ssr: false })
const MathSpeedTest = dynamic(() => import('@/components/tools/MathSpeedTest'), { ssr: false })
const ReadingSpeedTest = dynamic(() => import('@/components/tools/ReadingSpeedTest'), { ssr: false })
const TimePerceptionTest = dynamic(() => import('@/components/tools/TimePerceptionTest'), { ssr: false })
const ScrollSpeedTest = dynamic(() => import('@/components/tools/ScrollSpeedTest'), { ssr: false })
const MouseAccuracyTest = dynamic(() => import('@/components/tools/MouseAccuracyTest'), { ssr: false })
const ToolPlaceholder = dynamic(() => import('@/components/tools/ToolPlaceholder'), { ssr: false })

const ScoreSubmitModal = dynamic(() => import('@/components/ui/ScoreSubmitModal'), { ssr: false })
const LeaderboardTable = dynamic(() => import('@/components/ui/LeaderboardTable'), { ssr: false })
const AChampsProCard = dynamic(() => import('@/components/ui/AChampsProCard'), { ssr: false })

const TOOL_MAP: Record<string, React.ComponentType<{ onClose: () => void; onScore?: (score: number, durationMs?: number) => void; lang?: 'en' | 'pt' }>> = {
  'cps-test': CPSTest,
  'spacebar-test': SpacebarTest,
  'double-click-test': DoubleClickTest,
  'right-click-test': RightClickTest,
  'jitter-click-test': JitterClickTest,
  'drag-click-test': DragClickTest,
  'reaction-time': ReactionTimeTest,
  'aim-trainer': AimTrainer,
  'whack-a-mole': WhackAMole,
  'apm-test': APMTest,
  'typing-speed': TypingSpeedTest,
  'keyboard-test': KeyboardTest,
  'key-reaction': KeyReactionTest,
  'number-memory': NumberMemoryTest,
  'sequence-memory': SequenceMemory,
  'verbal-memory': VerbalMemoryTest,
  'chimp-test': ChimpTest,
  'mental-age-test': MentalAgeTest,
  'color-blind-test': ColorBlindTest,
  'color-hue-test': ColorHueTest,
  'peripheral-vision': PeripheralVisionTest,
  'hearing-test': HearingTest,
  'headphone-test': HeadphoneTest,
  'microphone-test': MicrophoneTest,
  'snake-game': SnakeGame,
  '2048-game': Game2048,
  'coreball': CoreBall,
  'memory-match': MemoryMatch,
  'math-speed-test': MathSpeedTest,
  'reading-speed': ReadingSpeedTest,
  'time-perception': TimePerceptionTest,
  'scroll-speed': ScrollSpeedTest,
  'mouse-accuracy': MouseAccuracyTest,
}

export default function ToolPageClient({ tool, h1, desc, intro, locale = 'en' }: { tool: Tool; h1?: string; desc?: string; intro?: React.ReactNode; locale?: 'en' | 'es' | 'pt' }) {
  const router = useRouter()
  const isEs = locale === 'es'
  const isPt = locale === 'pt'
  const homeHref = isPt ? '/pt' : isEs ? '/es' : '/'
  const ToolComponent = TOOL_MAP[tool.id] ?? ToolPlaceholder
  const cfg = SCORE_CONFIG[tool.id]

  // UI strings for the wrapper chrome (the widget localizes itself via `lang`).
  const tr = {
    backTools: isPt ? 'Todas as ferramentas' : isEs ? 'Todas las Herramientas' : 'All Tools',
    backAria: isPt ? 'Voltar para todas as ferramentas' : isEs ? 'Volver a todas las herramientas' : 'Back to all tools',
    testZone: isPt ? 'Zona de teste' : isEs ? 'Zona de Prueba' : 'Test Zone',
    live: isPt ? 'Ao vivo' : isEs ? 'En Vivo' : 'Live',
    challenged: isPt ? 'Você foi desafiado!' : isEs ? '¡Te han retado!' : "You've been challenged!",
    beat: isPt ? 'Supere' : isEs ? 'Supera' : 'Beat',
    toWin: isPt ? 'para vencer' : isEs ? 'para ganar' : 'to win',
    higherThan: (p: number) => isPt
      ? `Você superou ${p}% dos jogadores`
      : isEs ? `Superaste a ${p}% de los jugadores` : `You scored higher than ${p}% of players`,
    shareBtn: isPt ? 'Compartilhar e desafiar' : isEs ? 'Compartir y Retar' : 'Share & Challenge',
    copied: isPt ? 'Link de desafio copiado!' : isEs ? '¡Enlace de reto copiado!' : 'Challenge link copied!',
  }

  const widgetLang = isPt ? 'pt' : 'en'
  // Where a share/challenge link should point for this locale.
  const shareBase = isPt
    ? `toolsbracker.com/pt/${PT_ID_TO_SLUG[tool.id] ?? tool.id}`
    : isEs ? `toolsbracker.com/es/${tool.id}` : `toolsbracker.com/${tool.id}`

  const [pendingScore, setPendingScore] = useState<{ score: number; durationMs?: number } | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [percentile, setPercentile] = useState<number | null>(null)
  const [submittedCountry, setSubmittedCountry] = useState('')
  const [personalBest, setPersonalBestState] = useState<number | null>(null)
  const [challengeScore, setChallengeScore] = useState<number | null>(null)
  const [userCountry, setUserCountry] = useState('US')

  // detect challenge param & personal best (client-only)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const c = params.get('challenge')
    if (c) setChallengeScore(parseFloat(c))

    setPersonalBestState(getPersonalBest(tool.id))

    fetch('/api/geo')
      .then(r => r.json())
      .then(d => { if (d.country_code) setUserCountry(d.country_code) })
      .catch(() => {})
  }, [tool.id])

  const handleScore = useCallback((score: number, durationMs?: number) => {
    setPendingScore({ score, durationMs })
    setShowModal(true)
    setPercentile(null)
  }, [])

  const handleSubmitted = (p: number, country: string) => {
    setPercentile(p)
    setSubmittedCountry(country)
    setShowModal(false)
    setPersonalBestState(getPersonalBest(tool.id))
  }

  return (
    <div className="max-w-[860px] mx-auto px-6 md:px-8 mb-10">
      {/* Back link */}
      <button
        onClick={() => router.push(homeHref)}
        className="flex items-center gap-2 text-sm font-medium text-[#4a5568] mb-6 hover:text-[#667eea] transition-colors group"
        aria-label={tr.backAria}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true">
          <path d="M10 3L5 8l5 5" />
        </svg>
        {tr.backTools}
      </button>

      {/* Challenge banner */}
      {challengeScore !== null && cfg && (
        <div className="mb-4 px-5 py-3 rounded-2xl bg-[#fff7ed] border border-orange-300 flex items-center gap-3">
          <span className="text-xl">🏆</span>
          <div>
            <span className="font-bold text-orange-700">{tr.challenged} </span>
            <span className="text-sm text-orange-600">
              {tr.beat}{' '}
              <strong>
                {Number.isInteger(challengeScore) ? challengeScore.toLocaleString(isPt ? 'pt-BR' : 'en-US') : challengeScore.toLocaleString(isPt ? 'pt-BR' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {cfg.unit}
              </strong>{' '}
              {tr.toWin}
            </span>
          </div>
        </div>
      )}

      {/* Tool card */}
      <div className="border border-[#e2e8f0] rounded-[20px] overflow-hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        {/* Header bar */}
        <div className="flex items-center justify-between px-7 pt-5 pb-4 border-b border-[#e2e8f0]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#4a5568]">{tr.testZone}</span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase bg-[#f0f4ff] text-[#4338ca] border border-[#4338ca]/30 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4338ca] animate-pulse" />
              {tr.live}
            </span>
          </div>
          {personalBest !== null && cfg && (
            <span className="text-xs text-[#4a5568] font-medium">
              PB: <strong className="text-[#4338ca]">
                {Number.isInteger(personalBest) ? personalBest.toLocaleString() : personalBest.toFixed(2)} {cfg.unit}
              </strong>
            </span>
          )}
        </div>

        {/* Tool header */}
        <div className="flex items-center gap-4 px-7 py-5 border-b border-[#f0f4ff]">
          <div className="w-14 h-14 rounded-xl bg-[#f0f4ff] border border-[#667eea]/20 flex items-center justify-center text-3xl flex-shrink-0" aria-hidden="true">
            {tool.emoji}
          </div>
          <div>
            <h1 className="rd-h1 font-bold text-2xl text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {h1 ?? tool.name}
            </h1>
            <p className="text-sm text-[#4a5568] mt-0.5">{desc ?? tool.desc}</p>
          </div>
        </div>

        {/* Above-the-fold intro — real content before the interactive widget */}
        {intro && (
          <div className="px-7 py-4 border-b border-[#f0f4ff]">
            <p className="text-[14px] text-[#4a5568] leading-relaxed">{intro}</p>
          </div>
        )}

        {/* Tool content */}
        <div className="rd-tool p-7">
          <ToolComponent onClose={() => router.push(homeHref)} onScore={cfg ? handleScore : undefined} lang={widgetLang} />
        </div>
      </div>

      {/* Post-submit percentile + share card */}
      {percentile !== null && pendingScore && cfg && (
        <div className="mt-6 px-6 py-5 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white flex flex-col gap-3 shadow-lg">
          <div className="text-center">
            <div className="text-3xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              Top {100 - percentile + 1}%
            </div>
            <div className="text-sm opacity-80 mt-0.5">
              {tr.higherThan(percentile)}
            </div>
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <button
              onClick={() => {
                const s = pendingScore.score
                const locStr = isPt ? 'pt-BR' : 'en-US'
                const display = Number.isInteger(s) ? s.toLocaleString(locStr) : s.toLocaleString(locStr, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                const topPct = 100 - percentile + 1
                const text = isPt
                  ? `Fiz ${display} ${cfg.unit} no ToolsBracker (Top ${topPct}%). Consegue me superar? ${shareBase}?challenge=${s}`
                  : isEs
                    ? `Hice ${display} ${cfg.unit} en ToolsBracker (Top ${topPct}%) — ¡supérame! ${shareBase}?challenge=${s}`
                    : `I scored ${display} ${cfg.unit} on ToolsBracker (Top ${topPct}%) — beat me! ${shareBase}?challenge=${s}`
                const shareTitle = isPt
                  ? `Minha pontuação em ${h1 ?? tool.name}`
                  : isEs ? `Mi puntuación en ${h1 ?? tool.name}` : `My ${tool.name} Score`
                if (navigator.share) navigator.share({ title: shareTitle, text })
                else navigator.clipboard.writeText(text).then(() => alert(tr.copied))
              }}
              className="px-5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-semibold flex items-center gap-2 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              {isEs ? 'Compartir y Retar' : 'Share & Challenge'}
            </button>
            {submittedCountry && (
              <span className="text-sm opacity-70 self-center">
                {countryToFlag(submittedCountry)} {isPt ? 'enviado' : isEs ? 'enviado' : 'submitted'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Leaderboard */}
      {cfg && (
        <LeaderboardTable
          toolId={tool.id}
          unit={cfg.unit}
          direction={cfg.direction}
          userCountry={userCountry}
          locale={locale}
        />
      )}

      {/* Pro recommendation — shown on all leaderboard tools */}
      {cfg && <AChampsProCard locale={locale} />}

      {/* Submit modal */}
      {showModal && pendingScore && (
        <ScoreSubmitModal
          toolId={tool.id}
          score={pendingScore.score}
          durationMs={pendingScore.durationMs}
          locale={locale}
          onClose={() => setShowModal(false)}
          onSubmitted={handleSubmitted}
        />
      )}
    </div>
  )
}

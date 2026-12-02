'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'
import { spacebarStrings, fmtDecimal, type SpacebarStrings } from '@/lib/tool-i18n'

type GameState = 'idle' | 'running' | 'finished'

const DURATIONS = [5, 10, 15, 30]

function getRank(hits: number, duration: number, t: SpacebarStrings) {
  const hps = hits / duration
  if (hps >= 17) return { label: t.ranks.insane, color: 'text-purple-600' }
  if (hps >= 13) return { label: t.ranks.pro, color: 'text-blue-600' }
  if (hps >= 9)  return { label: t.ranks.fast, color: 'text-emerald-600' }
  if (hps >= 6)  return { label: t.ranks.average, color: 'text-yellow-600' }
  return { label: t.ranks.slow, color: 'text-[#4a5568]' }
}

export default function SpacebarTest({ onClose: _onClose, onScore, lang = 'en' }: ToolProps) {
  const t = spacebarStrings(lang)
  const [gameState, setGameState] = useState<GameState>('idle')
  const [hits, setHits] = useState(0)
  const [duration, setDuration] = useState(5)
  const [timeLeft, setTimeLeft] = useState(5)
  const [isTouchDevice] = useState(() =>
    typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  )
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const gameStateRef = useRef<GameState>('idle')
  const scoreFiredRef = useRef(false)

  const startGame = useCallback((dur: number) => {
    setGameState('running')
    gameStateRef.current = 'running'
    setHits(0)
    setTimeLeft(dur)
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setGameState('finished')
          gameStateRef.current = 'finished'
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    gameStateRef.current = 'idle'
    setHits(0)
    setTimeLeft(duration)
  }, [duration])

  const handleDurationSelect = useCallback((d: number) => {
    if (gameStateRef.current !== 'idle') return
    setDuration(d)
    setTimeLeft(d)
  }, [])

  // Spacebar handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      e.preventDefault()
      const state = gameStateRef.current
      if (state === 'finished') return
      if (state === 'idle') {
        startGame(duration)
        return
      }
      if (state === 'running') {
        setHits((h) => h + 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [duration, startGame])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(hits / duration, duration * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const handleTap = useCallback(() => {
    const state = gameStateRef.current
    if (state === 'finished') return
    if (state === 'idle') { startGame(duration); return }
    if (state === 'running') setHits((h) => h + 1)
  }, [duration, startGame])

  const hpsRaw = gameState === 'finished'
    ? hits / duration
    : hits / Math.max(1, duration - timeLeft)
  const hps = fmtDecimal(hpsRaw, lang)

  const rank = getRank(hits, duration, t)

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Duration selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {DURATIONS.map((d) => (
          <button
            key={d}
            onClick={() => handleDurationSelect(d)}
            disabled={gameState !== 'idle'}
            className={[
              'px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors',
              gameState !== 'idle'
                ? 'opacity-40 cursor-not-allowed'
                : 'cursor-pointer hover:bg-[#667eea] hover:text-white',
              duration === d
                ? 'bg-[#667eea] text-white'
                : 'bg-[#f0f4ff] text-[#667eea] border border-[#667eea]/30',
            ].join(' ')}
          >
            {d}s
          </button>
        ))}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: t.hits, value: hits },
          { label: t.hitsPerSec, value: gameState === 'idle' ? fmtDecimal(0, lang) : hps },
          { label: t.timeLeft, value: `${timeLeft}s` },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {s.value}
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all duration-1000"
          style={{ width: gameState === 'idle' ? '100%' : `${(timeLeft / duration) * 100}%` }}
        />
      </div>

      {/* Active zone — hidden when finished */}
      {gameState !== 'finished' && (
        <div
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2 text-center px-4">
              <span className="text-4xl">⎵</span>
              <span>{t.startCta}</span>
              <span className="text-sm font-normal opacity-70">{t.secondTest(duration)}</span>
              {isTouchDevice && (
                <button
                  onClick={handleTap}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors active:scale-95"
                >
                  {t.tapToStart}
                </button>
              )}
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-3 w-full px-4">
              <div className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{hits}</div>
              <div className="text-lg opacity-90">{t.running}</div>
              {isTouchDevice && (
                <button
                  onTouchStart={(e) => { e.preventDefault(); handleTap() }}
                  onClick={handleTap}
                  className="mt-1 w-full max-w-xs py-5 rounded-2xl bg-white/20 border-2 border-white/50 text-white font-bold text-lg active:scale-95 transition-transform"
                >
                  {t.tap}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Result screen */}
      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎉</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">
              {hits}<span className="text-2xl font-semibold text-[#4a5568] ml-2">{t.hitsWord}</span>
            </div>
            <div className="text-lg text-[#4a5568] font-medium mt-1">{t.hpsLine(hps)}</div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rank.color}`}>{rank.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">{t.pressesIn(hits, duration)}</div>
          </div>
          <button
            onClick={tryAgain}
            className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors"
          >
            {t.tryAgain}
          </button>
        </div>
      )}
    </div>
  )
}

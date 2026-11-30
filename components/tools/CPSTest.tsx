'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import type { ToolProps } from '@/lib/types'

const CPSScorePoster = dynamic(() => import('@/components/ui/CPSScorePoster'), { ssr: false })

type GameState = 'idle' | 'running' | 'finished'

const DURATIONS = [1, 2, 5, 10, 15, 30, 60, 100]

export default function CPSTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [clicks, setClicks] = useState(0)
  const [duration, setDuration] = useState(10)
  const [timeLeft, setTimeLeft] = useState(10)
  const [showPoster, setShowPoster] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const scoreFiredRef = useRef(false)

  const elapsed = duration - timeLeft
  const cps = gameState === 'finished'
    ? (clicks / duration).toFixed(2)
    : (clicks / Math.max(1, elapsed)).toFixed(2)

  const getRating = (n: number) => {
    if (n >= 14) return { label: 'Godlike',         color: 'text-purple-600' }
    if (n >= 10) return { label: 'Amazing',          color: 'text-blue-600' }
    if (n >= 7)  return { label: 'Good',             color: 'text-emerald-600' }
    if (n >= 4)  return { label: 'Average',          color: 'text-yellow-600' }
    return        { label: 'Keep Practicing',        color: 'text-[#4a5568]' }
  }

  // Fire onScore once when game finishes
  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      const finalCps = clicks / duration
      onScore?.(parseFloat(finalCps.toFixed(2)), duration * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  const start = useCallback(() => {
    setGameState('running')
    setClicks(0)
    setTimeLeft(duration)
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setGameState('finished')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [duration])

  const handleClick = useCallback(() => {
    if (gameState === 'finished') return
    if (gameState === 'idle') { start(); return }
    if (gameState === 'running') setClicks((c) => c + 1)
  }, [gameState, start])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    setClicks(0)
    setTimeLeft(duration)
    setShowPoster(false)
  }, [duration])

  const handleDurationSelect = useCallback((d: number) => {
    if (gameState !== 'idle') return
    setDuration(d)
    setTimeLeft(d)
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const rating = getRating(parseFloat(cps))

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
              'px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold transition-colors',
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
          { label: 'Clicks',    value: clicks },
          { label: 'CPS',       value: gameState === 'finished' ? cps : (clicks / Math.max(1, elapsed)).toFixed(2) },
          { label: 'Time Left', value: `${timeLeft}s` },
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
          style={{ width: `${(timeLeft / duration) * 100}%` }}
        />
      </div>

      {/* Click target */}
      {gameState !== 'finished' && (
        <div
          onClick={handleClick}
          style={{ pointerEvents: 'auto' }}
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 active:scale-95 flex items-center justify-center cursor-pointer',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea] hover:bg-[#e8ecff]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)] hover:shadow-[0_12px_40px_rgba(102,126,234,0.5)]',
          ].join(' ')}
          role="button"
          aria-label={gameState === 'idle' ? 'Click to start CPS Test' : 'Click!'}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">🖱️</span>
              <span>Click here to start!</span>
              <span className="text-sm font-normal opacity-70">{duration} second test</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{clicks}</span>
              <span className="text-lg opacity-90">CLICK CLICK CLICK!</span>
            </div>
          )}
        </div>
      )}

      {/* Result screen */}
      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎉</span>
          <div className="text-center flex flex-col items-center">
            <div className="rd-result-number text-[#1a1a2e]">{cps}</div>
            <div className="text-sm font-semibold uppercase tracking-wider text-[#4a5568] mt-1">CPS</div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-2">{clicks} clicks in {duration}s</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button
              onClick={tryAgain}
              className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => setShowPoster(true)}
              className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
              Share Score
            </button>
          </div>
        </div>
      )}

      {/* Poster modal */}
      {showPoster && (
        <CPSScorePoster
          cps={cps}
          clicks={clicks}
          duration={duration}
          ratingLabel={rating.label}
          onClose={() => setShowPoster(false)}
        />
      )}
    </div>
  )
}

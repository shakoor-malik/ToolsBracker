'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const DURATIONS = [5, 10, 15, 30]

function getRating(cps: number) {
  if (cps >= 8)  return { label: 'Insane', color: 'text-purple-600' }
  if (cps >= 6)  return { label: 'Pro', color: 'text-blue-600' }
  if (cps >= 4)  return { label: 'Good', color: 'text-emerald-600' }
  if (cps >= 2)  return { label: 'Average', color: 'text-yellow-600' }
  return { label: 'Keep Practicing', color: 'text-[#4a5568]' }
}

export default function RightClickTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [clicks, setClicks] = useState(0)
  const [duration, setDuration] = useState(5)
  const [timeLeft, setTimeLeft] = useState(5)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const gameStateRef = useRef<GameState>('idle')
  const scoreFiredRef = useRef(false)

  const elapsed = duration - timeLeft
  const cps = gameState === 'finished'
    ? (clicks / duration).toFixed(2)
    : (clicks / Math.max(1, elapsed)).toFixed(2)

  const start = useCallback((dur: number) => {
    setGameState('running')
    gameStateRef.current = 'running'
    setClicks(0)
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

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    const state = gameStateRef.current
    if (state === 'finished') return
    if (state === 'idle') { start(duration); return }
    if (state === 'running') setClicks((c) => c + 1)
  }, [duration, start])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    gameStateRef.current = 'idle'
    setClicks(0)
    setTimeLeft(duration)
  }, [duration])

  const handleDurationSelect = useCallback((d: number) => {
    if (gameStateRef.current !== 'idle') return
    setDuration(d)
    setTimeLeft(d)
  }, [])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(clicks / duration, duration * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const rating = getRating(parseFloat(cps))

  return (
    <div className="flex flex-col gap-6 select-none">
      <div className="flex flex-wrap gap-2 justify-center">
        {DURATIONS.map((d) => (
          <button key={d} onClick={() => handleDurationSelect(d)} disabled={gameState !== 'idle'}
            className={[
              'px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors',
              gameState !== 'idle' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-[#667eea] hover:text-white',
              duration === d ? 'bg-[#667eea] text-white' : 'bg-[#f0f4ff] text-[#667eea] border border-[#667eea]/30',
            ].join(' ')}>
            {d}s
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Clicks', value: clicks },
          { label: 'CPS', value: gameState === 'idle' ? '0.00' : cps },
          { label: 'Time Left', value: `${timeLeft}s` },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all duration-1000"
          style={{ width: `${(timeLeft / duration) * 100}%` }} />
      </div>

      {gameState !== 'finished' && (
        <div
          onContextMenu={handleContextMenu}
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center cursor-context-menu',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea] hover:bg-[#e8ecff]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}
          role="button"
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">🖱️</span>
              <span>Right-click to start!</span>
              <span className="text-sm font-normal opacity-70">{duration} second test</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{clicks}</span>
              <span className="text-lg opacity-90">RIGHT-CLICK!</span>
            </div>
          )}
        </div>
      )}

      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎉</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{cps}<span className="text-2xl font-semibold text-[#4a5568] ml-1">CPS</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">{clicks} right-clicks in {duration}s</div>
          </div>
          <button onClick={tryAgain} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}

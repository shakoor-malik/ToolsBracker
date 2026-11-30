'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const DURATIONS = [5, 10]

function detectJitter(intervals: number[]): boolean {
  if (intervals.length < 5) return false
  const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length
  const variance = intervals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / intervals.length
  const stdDev = Math.sqrt(variance)
  // Jitter = high CPS + high variance relative to mean
  return stdDev / mean > 0.4
}

function getRating(cps: number) {
  if (cps >= 14) return { label: 'Insane', color: 'text-purple-600' }
  if (cps >= 10) return { label: 'Pro', color: 'text-blue-600' }
  if (cps >= 7)  return { label: 'Good', color: 'text-emerald-600' }
  if (cps >= 4)  return { label: 'Average', color: 'text-yellow-600' }
  return { label: 'Keep Practicing', color: 'text-[#4a5568]' }
}

export default function JitterClickTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [clicks, setClicks] = useState(0)
  const [finalClicks, setFinalClicks] = useState(0)
  const [duration, setDuration] = useState(5)
  const [timeLeft, setTimeLeft] = useState(5)
  const [isJitter, setIsJitter] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const gameStateRef = useRef<GameState>('idle')
  const intervalsRef = useRef<number[]>([])
  const lastClickTimeRef = useRef<number | null>(null)
  const clicksRef = useRef(0)
  const scoreFiredRef = useRef(false)

  const elapsed = duration - timeLeft
  const cps = gameState === 'finished'
    ? (finalClicks / duration).toFixed(2)
    : (clicks / Math.max(1, elapsed)).toFixed(2)

  const start = useCallback((dur: number) => {
    setGameState('running')
    gameStateRef.current = 'running'
    setClicks(0)
    clicksRef.current = 0
    setTimeLeft(dur)
    intervalsRef.current = []
    lastClickTimeRef.current = null
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setFinalClicks(clicksRef.current)
          setIsJitter(detectJitter(intervalsRef.current))
          setGameState('finished')
          gameStateRef.current = 'finished'
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [])

  const handleClick = useCallback(() => {
    const state = gameStateRef.current
    if (state === 'finished') return
    if (state === 'idle') { start(duration); return }
    if (state === 'running') {
      const now = Date.now()
      if (lastClickTimeRef.current !== null) {
        intervalsRef.current.push(now - lastClickTimeRef.current)
      }
      lastClickTimeRef.current = now
      clicksRef.current += 1
      setClicks((c) => c + 1)
    }
  }, [duration, start])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    gameStateRef.current = 'idle'
    setClicks(0)
    setFinalClicks(0)
    clicksRef.current = 0
    setTimeLeft(duration)
    setIsJitter(false)
    intervalsRef.current = []
    lastClickTimeRef.current = null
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
        <div onClick={handleClick} role="button"
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center cursor-pointer active:scale-95',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea] hover:bg-[#e8ecff]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}>
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">💥</span>
              <span>Click to start!</span>
              <span className="text-sm font-normal opacity-70">Jitter click to maximise CPS</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{clicks}</span>
              <span className="text-lg opacity-90">JITTER CLICK!</span>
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
            {isJitter && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Jitter clicking detected!
              </div>
            )}
            <div className="text-sm text-[#4a5568] mt-2">{clicks} clicks in {duration}s</div>
          </div>
          <button onClick={tryAgain} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}

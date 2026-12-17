'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const DURATION = 30
const HOLES = 9
const MOLE_DURATION = 900

export default function WhackAMole({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [score, setScore] = useState(0)
  const [misses, setMisses] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const [activeMoles, setActiveMoles] = useState<Set<number>>(new Set())
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const moleTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map())
  const gameStateRef = useRef<GameState>('idle')
  const scoreRef = useRef(0)
  const scoreFiredRef = useRef(false)
  // Holds the latest popMole so it can reschedule itself without referencing
  // its own const before it is declared.
  const popMoleRef = useRef<() => void>(() => {})

  const popMole = useCallback(() => {
    if (gameStateRef.current !== 'running') return
    setActiveMoles((prev) => {
      const available = Array.from({ length: HOLES }, (_, i) => i).filter((i) => !prev.has(i))
      if (available.length === 0) return prev
      const hole = available[Math.floor(Math.random() * available.length)]
      const next = new Set(prev)
      next.add(hole)
      // Auto-remove after mole duration
      const t = setTimeout(() => {
        setActiveMoles((m) => { const s = new Set(m); s.delete(hole); return s })
        moleTimers.current.delete(hole)
        if (gameStateRef.current === 'running') {
          setTimeout(() => popMoleRef.current(), 200 + Math.random() * 400)
        }
      }, MOLE_DURATION)
      moleTimers.current.set(hole, t)
      return next
    })
  }, [])

  // Keep the ref pointing at the current popMole for the self-reschedule above.
  useEffect(() => { popMoleRef.current = popMole }, [popMole])

  const start = useCallback(() => {
    setGameState('running')
    gameStateRef.current = 'running'
    setScore(0)
    scoreRef.current = 0
    setMisses(0)
    setTimeLeft(DURATION)
    setActiveMoles(new Set())
    // Start popping moles
    for (let i = 0; i < 2; i++) {
      setTimeout(() => popMole(), i * 300)
    }
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          gameStateRef.current = 'finished'
          setGameState('finished')
          setActiveMoles(new Set())
          moleTimers.current.forEach((t) => clearTimeout(t))
          moleTimers.current.clear()
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [popMole])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    moleTimers.current.forEach((t) => clearTimeout(t))
    moleTimers.current.clear()
    setGameState('idle')
    gameStateRef.current = 'idle'
    setActiveMoles(new Set())
    setScore(0)
    setMisses(0)
    setTimeLeft(DURATION)
  }, [])

  const whack = useCallback((hole: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (gameStateRef.current !== 'running') return
    if (!activeMoles.has(hole)) return
    // Clear the mole's auto-remove timer
    clearTimeout(moleTimers.current.get(hole))
    moleTimers.current.delete(hole)
    setActiveMoles((prev) => { const s = new Set(prev); s.delete(hole); return s })
    setScore((s) => { scoreRef.current = s + 1; return s + 1 })
    setTimeout(popMole, 100 + Math.random() * 300)
  }, [activeMoles, popMole])

  const handleBoardClick = useCallback(() => {
    if (gameStateRef.current === 'idle') start()
  }, [start])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(score, DURATION * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => {
    clearInterval(timerRef.current!)
    moleTimers.current.forEach((t) => clearTimeout(t))
  }, [])

  const shareScore = () => {
    const text = `I whacked ${score} moles in ${DURATION}s on ToolsBracker! Can you beat it? 👉 toolsbracker.com/whack-a-mole`
    if (navigator.share) navigator.share({ title: 'My Whack-a-Mole Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Score', value: score },
          { label: 'Misses', value: misses },
          { label: 'Time', value: `${timeLeft}s` },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all duration-1000"
          style={{ width: gameState === 'idle' ? '100%' : `${(timeLeft / DURATION) * 100}%` }} />
      </div>

      {/* Board */}
      {gameState !== 'finished' && (
        <div
          onClick={handleBoardClick}
          className={[
            'w-full rounded-2xl p-4',
            gameState === 'idle'
              ? 'border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] min-h-[200px] flex items-center justify-center cursor-pointer'
              : 'bg-[#1a2e1a] border border-[#2a4a2a]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2 text-[#667eea]">
              <span className="text-4xl">🔨</span>
              <span className="font-bold text-lg">Click to start</span>
              <span className="text-sm opacity-70">Whack the moles for {DURATION} seconds</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: HOLES }, (_, i) => {
                const hasMole = activeMoles.has(i)
                return (
                  <div
                    key={i}
                    onClick={(e) => whack(i, e)}
                    className={[
                      'relative h-20 rounded-2xl border-2 flex items-end justify-center pb-1 overflow-hidden transition-all duration-150',
                      hasMole
                        ? 'border-yellow-400 bg-[#2a4a1a] cursor-pointer active:scale-95'
                        : 'border-[#2a4a2a] bg-[#1a3a1a] cursor-default',
                    ].join(' ')}
                  >
                    {/* Hole */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-5 rounded-full bg-black/60" />
                    {/* Mole */}
                    {hasMole && (
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce-slight">
                        <span className="text-3xl leading-none">🐹</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Result */}
      {gameState === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🔨</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{score}<span className="text-2xl font-semibold text-[#4a5568] ml-2">moles</span></div>
            <div className="text-sm text-[#4a5568] mt-1">in {DURATION} seconds</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={tryAgain} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              Share Score
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

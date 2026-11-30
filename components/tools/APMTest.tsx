'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const DURATION = 60

function getRating(apm: number) {
  if (apm >= 400) return { label: 'Pro Level', color: 'text-purple-600' }
  if (apm >= 250) return { label: 'Advanced', color: 'text-blue-600' }
  if (apm >= 150) return { label: 'Intermediate', color: 'text-emerald-600' }
  if (apm >= 80)  return { label: 'Casual', color: 'text-yellow-600' }
  return { label: 'Beginner', color: 'text-[#4a5568]' }
}

export default function APMTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [actions, setActions] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const gameStateRef = useRef<GameState>('idle')
  const actionsRef = useRef(0)
  const scoreFiredRef = useRef(false)

  const start = useCallback(() => {
    setGameState('running')
    gameStateRef.current = 'running'
    setActions(0)
    actionsRef.current = 0
    setTimeLeft(DURATION)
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
    setActions(0)
    actionsRef.current = 0
    setTimeLeft(DURATION)
  }, [])

  const countAction = useCallback(() => {
    if (gameStateRef.current !== 'running') return
    actionsRef.current += 1
    setActions(actionsRef.current)
  }, [])

  // Track all key presses and mouse clicks
  useEffect(() => {
    const onKeyDown = () => countAction()
    const onMouseDown = () => countAction()
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mousedown', onMouseDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mousedown', onMouseDown)
    }
  }, [countAction])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(Math.round((actions / DURATION) * 60), DURATION * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const elapsed = DURATION - timeLeft
  const apm = gameState === 'finished'
    ? Math.round((actions / DURATION) * 60)
    : elapsed > 0 ? Math.round((actions / elapsed) * 60) : 0
  const rating = getRating(apm)

  const shareScore = () => {
    const text = `My APM is ${apm} (${actions} total actions in ${DURATION}s) on ToolsBracker! Can you beat it? 👉 toolsbracker.com/apm-test`
    if (navigator.share) navigator.share({ title: 'My APM Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Actions', value: actions },
          { label: 'APM', value: gameState === 'idle' ? 0 : apm },
          { label: 'Time Left', value: `${timeLeft}s` },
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

      {/* CTA / running area */}
      {gameState !== 'finished' && (
        <div
          onClick={gameState === 'idle' ? start : undefined}
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea] cursor-pointer hover:bg-[#e8ecff]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">⏱️</span>
              <span>Click to start 60s APM test</span>
              <span className="text-sm font-normal opacity-70">Spam keys + clicks as fast as possible</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{apm}</span>
              <span className="text-lg opacity-90">APM — keep going!</span>
              <span className="text-sm opacity-70">{actions} total actions</span>
            </div>
          )}
        </div>
      )}

      {/* Result */}
      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">⏱️</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{apm}<span className="text-2xl font-semibold text-[#4a5568] ml-1">APM</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">{actions} total actions in {DURATION}s</div>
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

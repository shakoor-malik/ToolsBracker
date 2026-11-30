'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const DURATIONS = [5, 10, 15, 30]

function getRating(dps: number) {
  if (dps >= 20) return { label: 'Insane', color: 'text-purple-600' }
  if (dps >= 14) return { label: 'Excellent', color: 'text-blue-600' }
  if (dps >= 8)  return { label: 'Good', color: 'text-emerald-600' }
  if (dps >= 4)  return { label: 'Average', color: 'text-yellow-600' }
  return { label: 'Keep Practicing', color: 'text-[#4a5568]' }
}

export default function DragClickTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [count, setCount] = useState(0)
  const [duration, setDuration] = useState(10)
  const [timeLeft, setTimeLeft] = useState(10)
  const [isDragging, setIsDragging] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isDownRef = useRef(false)
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)
  const movedRef = useRef(false)
  const gameStateRef = useRef<GameState>('idle')
  const scoreFiredRef = useRef(false)

  const start = useCallback((dur: number) => {
    setGameState('running')
    gameStateRef.current = 'running'
    setCount(0)
    setTimeLeft(dur)
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setGameState('finished')
          gameStateRef.current = 'finished'
          isDownRef.current = false
          setIsDragging(false)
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
    setCount(0)
    setTimeLeft(duration)
    isDownRef.current = false
    setIsDragging(false)
  }, [duration])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (gameStateRef.current === 'finished') return
    if (gameStateRef.current === 'idle') {
      start(duration)
    }
    isDownRef.current = true
    lastPosRef.current = { x: e.clientX, y: e.clientY }
    movedRef.current = false
    setIsDragging(true)
  }, [duration, start])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDownRef.current || gameStateRef.current !== 'running') return
    const last = lastPosRef.current
    if (!last) return
    const dx = e.clientX - last.x
    const dy = e.clientY - last.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (dist > 4) {
      movedRef.current = true
      lastPosRef.current = { x: e.clientX, y: e.clientY }
      setCount((c) => c + 1)
    }
  }, [])

  const handleMouseUp = useCallback(() => {
    isDownRef.current = false
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(count / duration, duration * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const elapsed = duration - timeLeft
  const dps = gameState === 'finished'
    ? (count / duration).toFixed(2)
    : (count / Math.max(1, elapsed)).toFixed(2)

  const rating = getRating(parseFloat(dps))

  const shareScore = () => {
    const text = `I scored ${dps} drag CPS (${count} registrations in ${duration}s) on ToolsBracker! Can you beat it? 👉 toolsbracker.com/drag-click-test`
    if (navigator.share) navigator.share({ title: 'My Drag Click Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Duration selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {DURATIONS.map((d) => (
          <button
            key={d}
            onClick={() => { if (gameState === 'idle') { setDuration(d); setTimeLeft(d) } }}
            disabled={gameState !== 'idle'}
            className={[
              'px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors',
              gameState !== 'idle' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-[#667eea] hover:text-white',
              duration === d ? 'bg-[#667eea] text-white' : 'bg-[#f0f4ff] text-[#667eea] border border-[#667eea]/30',
            ].join(' ')}
          >{d}s</button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Registrations', value: count },
          { label: 'Drag/s', value: gameState === 'idle' ? '0.00' : dps },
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
          style={{ width: gameState === 'idle' ? '100%' : `${(timeLeft / duration) * 100}%` }} />
      </div>

      {/* Play area */}
      {gameState !== 'finished' && (
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center cursor-crosshair',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea]'
              : isDragging
                ? 'border-[#764ba2] bg-gradient-to-br from-[#764ba2] to-[#667eea] text-white shadow-[0_8px_30px_rgba(118,75,162,0.5)]'
                : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2 pointer-events-none">
              <span className="text-4xl">🖱️</span>
              <span>Hold &amp; drag to start!</span>
              <span className="text-sm font-normal opacity-70">Hold mouse button + drag rapidly</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2 pointer-events-none">
              <span className="text-5xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{count}</span>
              <span className="text-lg opacity-90">{isDragging ? '⚡ Dragging!' : 'Hold & drag fast!'}</span>
            </div>
          )}
        </div>
      )}

      {/* Result */}
      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎉</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{dps}<span className="text-2xl font-semibold text-[#4a5568] ml-1">Drag/s</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">{count} registrations in {duration}s</div>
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

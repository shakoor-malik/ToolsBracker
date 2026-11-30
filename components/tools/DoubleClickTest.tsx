'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'finished'

const MAX = 5

function getRating(ms: number) {
  if (ms < 150) return { label: 'Excellent', color: 'text-purple-600' }
  if (ms < 250) return { label: 'Good', color: 'text-emerald-600' }
  return { label: 'Slow', color: 'text-[#4a5568]' }
}

export default function DoubleClickTest({ onClose: _onClose, onScore }: ToolProps) {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [times, setTimes] = useState<number[]>([])
  const [lastMs, setLastMs] = useState<number | null>(null)
  const lastClickRef = useRef<number | null>(null)
  const timesRef = useRef<number[]>([])
  const scoreFiredRef = useRef(false)

  const avg = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0

  const handleClick = useCallback(() => {
    if (gameState === 'finished') return
    const now = Date.now()

    if (gameState === 'idle') {
      setGameState('running')
      lastClickRef.current = now
      return
    }

    if (lastClickRef.current === null) {
      lastClickRef.current = now
      return
    }

    const diff = now - lastClickRef.current
    if (diff < 500) {
      const next = [...timesRef.current, diff]
      timesRef.current = next
      setLastMs(diff)
      setTimes(next)
      if (next.length >= MAX) setGameState('finished')
      lastClickRef.current = null
    } else {
      lastClickRef.current = now
    }
  }, [gameState])

  const reset = useCallback(() => {
    setGameState('idle')
    setTimes([])
    setLastMs(null)
    lastClickRef.current = null
    timesRef.current = []
  }, [])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(avg)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  const rating = avg > 0 ? getRating(avg) : null

  return (
    <div className="flex flex-col gap-6 select-none">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Attempts', value: `${times.length}/${MAX}` },
          { label: 'Last (ms)', value: lastMs ?? '—' },
          { label: 'Avg (ms)', value: avg || '—' },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all duration-300"
          style={{ width: `${(times.length / MAX) * 100}%` }} />
      </div>

      {gameState !== 'finished' && (
        <div
          onClick={handleClick}
          role="button"
          className={[
            'w-full min-h-[160px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center cursor-pointer active:scale-95',
            gameState === 'idle'
              ? 'border-dashed border-[#667eea]/40 bg-[#f0f4ff] text-[#667eea] hover:bg-[#e8ecff]'
              : 'border-[#667eea] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white shadow-[0_8px_30px_rgba(102,126,234,0.4)]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">🖱️</span>
              <span>Click to start!</span>
              <span className="text-sm font-normal opacity-70">Measure double-click speed — {MAX} rounds</span>
            </div>
          )}
          {gameState === 'running' && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl font-extrabold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {lastMs !== null ? `${lastMs}ms` : 'Click twice fast!'}
              </span>
              <span className="text-lg opacity-90">Double-click as fast as you can</span>
            </div>
          )}
        </div>
      )}

      {gameState === 'finished' && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎉</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{avg}<span className="text-2xl font-semibold text-[#4a5568] ml-1">ms</span></div>
            {rating && <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>}
            <div className="text-sm text-[#4a5568] mt-1">Average of {MAX} double clicks</div>
          </div>
          <button onClick={reset} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}

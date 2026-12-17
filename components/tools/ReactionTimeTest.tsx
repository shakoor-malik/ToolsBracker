'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'
import { reactionTier } from '@/lib/stats'

type State = 'idle' | 'waiting' | 'ready' | 'result'

// Colors per canonical tier (labels come from lib/stats.ts so every surface agrees).
const TIER_COLORS: Record<string, string> = {
  'Elite': 'text-purple-600',
  'Pro level': 'text-blue-600',
  'Good': 'text-emerald-600',
  'Average': 'text-yellow-600',
  'Below average': 'text-orange-600',
  'Slow': 'text-[#4a5568]',
}

function getRating(ms: number) {
  const label = reactionTier(ms)
  return { label, color: TIER_COLORS[label] ?? 'text-[#4a5568]' }
}

export default function ReactionTimeTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [reactionMs, setReactionMs] = useState<number | null>(null)
  const [times, setTimes] = useState<number[]>([])
  const [tooEarly, setTooEarly] = useState(false)
  const startRef = useRef<number>(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stateRef = useRef<State>('idle')
  const scoreFiredRef = useRef(false)

  const goWaiting = useCallback(() => {
    setTooEarly(false)
    setState('waiting')
    stateRef.current = 'waiting'
    const delay = 1500 + Math.random() * 3000
    timerRef.current = setTimeout(() => {
      setState('ready')
      stateRef.current = 'ready'
      startRef.current = performance.now()
    }, delay)
  }, [])

  const handleClick = useCallback(() => {
    const s = stateRef.current
    if (s === 'idle') { goWaiting(); return }
    if (s === 'waiting') {
      clearTimeout(timerRef.current!)
      setTooEarly(true)
      setState('idle')
      stateRef.current = 'idle'
      return
    }
    if (s === 'ready') {
      const ms = Math.round(performance.now() - startRef.current)
      setReactionMs(ms)
      setTimes((prev) => [...prev, ms])
      setState('result')
      stateRef.current = 'result'
      return
    }
    if (s === 'result') { goWaiting() }
  }, [goWaiting])

  useEffect(() => {
    if (state === 'result' && reactionMs !== null && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(reactionMs)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => () => clearTimeout(timerRef.current!), [])

  const avg = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null
  const best = times.length ? Math.min(...times) : null
  const rating = reactionMs !== null ? getRating(reactionMs) : null

  const shareScore = () => {
    const text = `My reaction time is ${reactionMs}ms on ToolsBracker! Average over ${times.length} tries: ${avg}ms. Can you beat it? 👉 toolsbracker.com/reaction-time`
    if (navigator.share) navigator.share({ title: 'My Reaction Time', text })
    else navigator.clipboard.writeText(text)
  }

  const bgClass = state === 'ready'
    ? 'bg-emerald-500 border-emerald-500'
    : state === 'waiting'
      ? 'bg-red-500 border-red-500'
      : 'bg-[#f0f4ff] border-dashed border-[#667eea]/40'

  const textClass = state === 'waiting' || state === 'ready' ? 'text-white' : 'text-[#667eea]'

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Stats */}
      {times.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Last', value: `${reactionMs ?? times[times.length - 1]}ms` },
            { label: 'Average', value: `${avg}ms` },
            { label: 'Best', value: `${best}ms` },
          ].map((s) => (
            <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Main click area — shown when not finished */}
      {state !== 'result' && (
        <div
          onClick={handleClick}
          className={`w-full min-h-[220px] rounded-2xl border-2 font-bold text-xl transition-all duration-150 flex items-center justify-center cursor-pointer ${bgClass} ${textClass}`}
          role="button"
        >
          <div className="flex flex-col items-center gap-3 text-center px-4">
            {state === 'idle' && (
              <>
                <span className="text-5xl">⚡</span>
                <span className="text-xl">Click to start</span>
                <span className="text-sm font-normal">Click as soon as you see green</span>
                {tooEarly && <span className="text-red-500 text-sm font-bold bg-white/80 px-3 py-1 rounded-lg">Too early! Wait for green.</span>}
              </>
            )}
            {state === 'waiting' && (
              <>
                <span className="text-5xl">🔴</span>
                <span className="text-xl">Wait for green…</span>
                <span className="text-sm font-normal opacity-80">Don&apos;t click yet!</span>
              </>
            )}
            {state === 'ready' && (
              <>
                <span className="text-5xl">🟢</span>
                <span className="text-2xl font-extrabold">CLICK NOW!</span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Result */}
      {state === 'result' && reactionMs !== null && rating && (
        <div className="w-full min-h-[160px] rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">⚡</span>
          <div className="text-center flex flex-col items-center">
            <div className="rd-result-number text-[#1a1a2e]">
              {reactionMs}<span className="text-xl font-semibold text-[#4a5568] ml-1">ms</span>
            </div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            {times.length > 1 && <div className="text-sm text-[#4a5568] mt-2">Average: {avg}ms over {times.length} tries</div>}
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={handleClick} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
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

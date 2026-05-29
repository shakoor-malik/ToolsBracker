'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const TARGETS = [3, 5, 7, 10, 15]
const ROUNDS = 5
interface Result { target: number; actual: number; diff: number }
type State = 'idle' | 'timing' | 'result' | 'finished'

export default function TimePerceptionTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [lastResult, setLastResult] = useState<Result | null>(null)
  const startRef = useRef(0)
  const scoreFiredRef = useRef(false)

  const nextRound = useCallback((r: number, prev: Result[]) => {
    const t = TARGETS[r]
    setTarget(t)
    setRound(r)
    setLastResult(null)
    startRef.current = performance.now()
    setState('timing')
    if (r >= ROUNDS) {
      const avg = prev.reduce((a, x) => a + x.diff, 0) / prev.length
      setState('finished')
    }
  }, [])

  const start = useCallback(() => {
    setResults([])
    setLastResult(null)
    setRound(0)
    setTarget(TARGETS[0])
    startRef.current = performance.now()
    setState('timing')
  }, [])

  const handleClick = useCallback(() => {
    if (state !== 'timing') return
    const elapsed = (performance.now() - startRef.current) / 1000
    const diff = Math.abs(elapsed - target)
    const result: Result = { target, actual: parseFloat(elapsed.toFixed(2)), diff: parseFloat(diff.toFixed(2)) }
    const newResults = [...results, result]
    setResults(newResults)
    setLastResult(result)
    setState('result')

    const next = round + 1
    if (next >= ROUNDS) {
      setTimeout(() => setState('finished'), 1200)
    } else {
      setTimeout(() => {
        setRound(next)
        setTarget(TARGETS[next])
        setLastResult(null)
        startRef.current = performance.now()
        setState('timing')
      }, 1200)
    }
  }, [state, target, results, round])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      const avg = results.length > 0 ? results.reduce((a, r) => a + r.diff, 0) / results.length : 0
      onScore?.(avg)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const avgDiff = results.length > 0 ? results.reduce((a, r) => a + r.diff, 0) / results.length : 0

  const getRating = (d: number) => {
    if (d < 0.3) return { label: 'Incredible Precision! ⏱️', color: 'text-purple-600' }
    if (d < 0.7) return { label: 'Excellent', color: 'text-blue-600' }
    if (d < 1.5) return { label: 'Average', color: 'text-emerald-600' }
    return { label: 'Needs Practice', color: 'text-yellow-600' }
  }

  const shareScore = () => {
    const text = `My average time perception error is ${avgDiff.toFixed(2)}s on ToolsBracker! ⏰ toolsbracker.com/time-perception`
    if (navigator.share) navigator.share({ title: 'My Time Perception Score', text })
    else navigator.clipboard.writeText(text)
  }

  const rating = getRating(avgDiff)

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">⏰</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Time Perception Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">A target time is shown. Click the button when you think that many seconds have passed. No clock — trust your instincts!</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {(state === 'timing' || state === 'result') && (
        <div className="flex flex-col gap-4 items-center">
          <div className="flex items-center justify-between w-full text-sm">
            <span className="text-[#4a5568]">Round {round + 1} of {ROUNDS}</span>
            <div className="flex gap-1">{TARGETS.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < round ? 'bg-[#667eea]' : i === round ? 'bg-[#764ba2]' : 'bg-[#e2e8f0]'}`} />
            ))}</div>
          </div>

          <div className="text-center">
            <div className="text-sm text-[#4a5568] mb-2">Click when you think</div>
            <div className="text-6xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{target}s</div>
            <div className="text-sm text-[#4a5568] mt-1">have passed</div>
          </div>

          <button
            onClick={handleClick}
            disabled={state === 'result'}
            className={[
              'w-44 h-44 rounded-full font-extrabold text-xl text-white transition-all',
              state === 'result'
                ? 'bg-emerald-500 scale-95'
                : 'bg-[#667eea] hover:bg-[#5a6fd8] active:scale-95 shadow-[0_8px_24px_rgba(102,126,234,0.4)]',
            ].join(' ')}
          >
            {state === 'result' && lastResult ? (
              <div className="text-center leading-tight">
                <div className="text-base">{lastResult.actual}s</div>
                <div className="text-sm font-normal">±{lastResult.diff}s</div>
              </div>
            ) : 'CLICK'}
          </button>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">⏰</span>
          <div className="text-center">
            <div className="text-sm text-[#4a5568] mb-1">Average error</div>
            <div className="text-5xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{avgDiff.toFixed(2)}s</div>
            <div className={`text-base font-bold mt-1 ${rating.color}`}>{rating.label}</div>
          </div>
          <div className="w-full max-w-xs flex flex-col gap-1.5">
            {results.map((res, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[#4a5568]">Target: {res.target}s</span>
                <span className="text-[#4a5568]">You: {res.actual}s</span>
                <span className={res.diff < 0.5 ? 'text-emerald-600 font-bold' : 'text-[#4a5568]'}>±{res.diff}s</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={start} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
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

'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const ROUNDS = 15
const INITIAL_RADIUS = 55
const SHRINK_MS = 30
const SHRINK_PX = 1.0
type State = 'idle' | 'running' | 'finished'
interface Target { x: number; y: number; r: number }

export default function MouseAccuracyTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [target, setTarget] = useState<Target | null>(null)
  const [round, setRound] = useState(0)
  const [hits, setHits] = useState(0)
  const [totalMs, setTotalMs] = useState(0)
  const areaRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef<State>('idle')
  const hitsRef = useRef(0)
  const roundRef = useRef(0)
  const totalMsRef = useRef(0)
  const shrinkRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const targetRef = useRef<Target | null>(null)
  const roundStartRef = useRef(0)
  const scoreFiredRef = useRef(false)
  // Holds the latest showTarget so a round can start the next one without
  // referencing its own const before it is declared.
  const showTargetRef = useRef<(r: number) => void>(() => {})

  const stopShrink = useCallback(() => {
    if (shrinkRef.current) { clearInterval(shrinkRef.current); shrinkRef.current = null }
  }, [])

  const showTarget = useCallback((r: number) => {
    stopShrink()
    const area = areaRef.current
    if (!area) return
    const { width, height } = area.getBoundingClientRect()
    const margin = INITIAL_RADIUS + 8
    const x = margin + Math.random() * (width - margin * 2)
    const y = margin + Math.random() * (height - margin * 2)
    const t: Target = { x, y, r: INITIAL_RADIUS }
    targetRef.current = t
    setTarget({ ...t })
    roundStartRef.current = performance.now()

    shrinkRef.current = setInterval(() => {
      if (!targetRef.current) return
      const newR = targetRef.current.r - SHRINK_PX
      if (newR <= 0) {
        stopShrink()
        targetRef.current = null
        setTarget(null)
        const next = r + 1
        roundRef.current = next
        setRound(next)
        if (next >= ROUNDS) { stateRef.current = 'finished'; setState('finished'); setTotalMs(totalMsRef.current) }
        else showTargetRef.current(next)
        return
      }
      targetRef.current = { ...targetRef.current, r: newR }
      setTarget({ ...targetRef.current, r: newR })
    }, SHRINK_MS)
  }, [stopShrink])

  // Keep the ref pointing at the current showTarget for the self-advance above.
  useEffect(() => { showTargetRef.current = showTarget }, [showTarget])

  const start = useCallback(() => {
    stateRef.current = 'running'
    hitsRef.current = 0; roundRef.current = 0; totalMsRef.current = 0
    setHits(0); setRound(0); setTotalMs(0)
    setState('running')
    showTarget(0)
  }, [showTarget])

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (stateRef.current !== 'running' || !targetRef.current) return
    const rect = areaRef.current!.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const t = targetRef.current
    if (Math.sqrt((x - t.x) ** 2 + (y - t.y) ** 2) <= t.r) {
      const elapsed = performance.now() - roundStartRef.current
      totalMsRef.current += elapsed
      hitsRef.current += 1
      setHits(hitsRef.current)
      stopShrink()
      targetRef.current = null
      setTarget(null)
      const next = roundRef.current + 1
      roundRef.current = next
      setRound(next)
      if (next >= ROUNDS) { stateRef.current = 'finished'; setState('finished'); setTotalMs(totalMsRef.current) }
      else showTarget(next)
    }
  }, [stopShrink, showTarget])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(Math.round((hits / ROUNDS) * 100))
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => () => stopShrink(), [stopShrink])

  const accuracy = Math.round((hits / ROUNDS) * 100)
  const avgMs = hits > 0 ? Math.round(totalMs / hits) : 0

  const shareScore = () => {
    const text = `I got ${hits}/${ROUNDS} targets (${accuracy}% accuracy) on ToolsBracker's Mouse Accuracy Test! 🎯 toolsbracker.com/mouse-accuracy`
    if (navigator.share) navigator.share({ title: 'My Mouse Accuracy Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎯</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Mouse Accuracy Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Click the shrinking circles before they disappear. {ROUNDS} targets — be fast and precise!</p>
          <button onClick={start} className="rd-btn-xl mt-1 bg-[#667eea] text-white hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {state === 'running' && (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-[#667eea]">Hits: {hits}</span>
            <span className="text-[#4a5568]">Target {round + 1} of {ROUNDS}</span>
          </div>
          <div
            ref={areaRef}
            onClick={handleClick}
            className="relative w-full rounded-2xl bg-[#0f0f1a] border border-[#2a2a4a] cursor-crosshair overflow-hidden"
            style={{ height: 280 }}
          >
            {target && (
              <div
                className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-none"
                style={{
                  width: target.r * 2,
                  height: target.r * 2,
                  left: target.x,
                  top: target.y,
                  background: `rgba(102,126,234,${0.3 + (target.r / INITIAL_RADIUS) * 0.7})`,
                  boxShadow: `0 0 ${target.r * 0.5}px rgba(102,126,234,0.6)`,
                  border: '2px solid rgba(102,126,234,0.8)',
                }}
              />
            )}
          </div>
          <p className="text-center text-xs text-[#4a5568]">Click the circle before it shrinks away!</p>
        </>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎯</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{accuracy}<span className="text-2xl font-semibold text-[#4a5568]">%</span></div>
            <div className="text-sm text-[#4a5568] mt-1">{hits}/{ROUNDS} hits · avg {avgMs}ms per click</div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${accuracy >= 90 ? 'text-purple-600' : accuracy >= 70 ? 'text-blue-600' : accuracy >= 50 ? 'text-emerald-600' : 'text-yellow-700'}`}>
              {accuracy >= 90 ? 'Sharpshooter! 🎯' : accuracy >= 70 ? 'Good Accuracy' : accuracy >= 50 ? 'Average' : 'Keep Practicing'}
            </div>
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

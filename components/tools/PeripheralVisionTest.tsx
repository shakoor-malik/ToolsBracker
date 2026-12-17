'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type State = 'idle' | 'running' | 'finished'
const ROUNDS = 10

interface Stimulus { x: number; y: number; angle: number; distance: number }

export default function PeripheralVisionTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [stimulus, setStimulus] = useState<Stimulus | null>(null)
  const [round, setRound] = useState(0)
  const [hits, setHits] = useState(0)
  const [maxDist, setMaxDist] = useState(0)
  const [tooEarly, setTooEarly] = useState(false)
  const areaRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef<State>('idle')
  const stimRef = useRef<Stimulus | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scoreFiredRef = useRef(false)
  // Holds the latest showStimulus so a round can start the next one without
  // referencing its own const before it is declared.
  const showStimulusRef = useRef<(roundNum: number) => void>(() => {})

  const showStimulus = useCallback((roundNum: number) => {
    setTooEarly(false)
    setStimulus(null)
    stimRef.current = null
    // Distance increases with rounds
    const distance = 30 + roundNum * 7
    const angle = Math.random() * 360
    const rad = (angle * Math.PI) / 180
    // x,y as % from center (50,50)
    const x = 50 + (distance / 2) * Math.cos(rad)
    const y = 50 + (distance / 2) * Math.sin(rad)
    const clampedX = Math.max(5, Math.min(95, x))
    const clampedY = Math.max(5, Math.min(95, y))
    const delay = 1000 + Math.random() * 2000
    timerRef.current = setTimeout(() => {
      if (stateRef.current !== 'running') return
      const s = { x: clampedX, y: clampedY, angle, distance }
      setStimulus(s)
      stimRef.current = s
      // Auto-advance if not clicked in 1.5s
      timerRef.current = setTimeout(() => {
        if (stimRef.current) {
          stimRef.current = null
          setStimulus(null)
          const next = roundNum + 1
          if (next >= ROUNDS) { setState('finished'); stateRef.current = 'finished' }
          else { setRound(next); showStimulusRef.current(next) }
        }
      }, 1500)
    }, delay)
  }, [])

  // Keep the ref pointing at the current showStimulus for the self-advance above.
  useEffect(() => { showStimulusRef.current = showStimulus }, [showStimulus])

  const start = useCallback(() => {
    stateRef.current = 'running'
    setState('running')
    setRound(0)
    setHits(0)
    setMaxDist(0)
    setTooEarly(false)
    showStimulus(0)
  }, [showStimulus])

  const handleAreaClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (stateRef.current !== 'running') return
    const s = stimRef.current
    if (!s) {
      setTooEarly(true)
      return
    }
    clearTimeout(timerRef.current!)
    // Check if click was near stimulus
    const rect = areaRef.current!.getBoundingClientRect()
    const cx = ((e.clientX - rect.left) / rect.width) * 100
    const cy = ((e.clientY - rect.top) / rect.height) * 100
    const dist = Math.sqrt((cx - s.x) ** 2 + (cy - s.y) ** 2)
    if (dist < 15) {
      setHits((h) => h + 1)
      setMaxDist((m) => Math.max(m, s.distance))
    }
    stimRef.current = null
    setStimulus(null)
    const next = round + 1
    if (next >= ROUNDS) { setState('finished'); stateRef.current = 'finished' }
    else { setRound(next); showStimulus(next) }
  }, [round, showStimulus])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(hits)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => () => clearTimeout(timerRef.current!), [])

  const shareScore = () => {
    const text = `I scored ${hits}/${ROUNDS} on the Peripheral Vision Test on ToolsBracker! Max detection angle: ${maxDist}° equivalent. 👉 toolsbracker.com/peripheral-vision`
    if (navigator.share) navigator.share({ title: 'My Peripheral Vision Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none">
      {state !== 'idle' && state !== 'finished' && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#4a5568]">Round {round + 1} of {ROUNDS}</span>
          <span className="font-bold text-[#667eea]">Hits: {hits}</span>
        </div>
      )}

      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">👀</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Peripheral Vision Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Keep your eyes on the center dot. Click the dot that appears in your periphery. Don&apos;t look directly at it!</p>
          <button onClick={start} className="rd-btn-xl mt-1 bg-[#667eea] text-white hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {state === 'running' && (
        <>
          {tooEarly && <p className="text-center text-xs text-red-500 font-semibold">Nothing appeared yet — wait for the dot!</p>}
          <div
            ref={areaRef}
            onClick={handleAreaClick}
            className="relative w-full rounded-2xl bg-[#0f0f1a] border border-[#2a2a4a] cursor-crosshair overflow-hidden"
            style={{ height: 280 }}
          >
            {/* Center fixation */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#667eea] shadow-[0_0_12px_rgba(102,126,234,0.8)]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white" />
            {/* Stimulus */}
            {stimulus && (
              <div
                className="absolute w-5 h-5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${stimulus.x}%`, top: `${stimulus.y}%` }}
              />
            )}
          </div>
          <p className="text-center text-xs text-[#4a5568]">Focus on the blue dot in the center. Click the white dot when it appears.</p>
        </>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">👀</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{hits}<span className="text-2xl font-semibold text-[#4a5568]">/{ROUNDS}</span></div>
            <div className="text-sm text-[#4a5568] mt-1">dots detected in peripheral vision</div>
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

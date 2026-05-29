'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const DURATION = 5
type State = 'idle' | 'countdown' | 'running' | 'finished'

export default function ScrollSpeedTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [countdown, setCountdown] = useState(3)
  const [scrollPx, setScrollPx] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const [spd, setSpd] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const lastScrollRef = useRef(0)
  const totalScrollRef = useRef(0)
  const startTimeRef = useRef(0)
  const stateRef = useRef<State>('idle')
  const scoreFiredRef = useRef(false)

  const start = useCallback(() => {
    stateRef.current = 'countdown'
    setState('countdown')
    setCountdown(3)
    let c = 3
    const id = setInterval(() => {
      c -= 1
      setCountdown(c)
      if (c <= 0) {
        clearInterval(id)
        totalScrollRef.current = 0
        lastScrollRef.current = 0
        startTimeRef.current = performance.now()
        if (scrollRef.current) scrollRef.current.scrollTop = 0
        setScrollPx(0)
        setTimeLeft(DURATION)
        stateRef.current = 'running'
        setState('running')
      }
    }, 1000)
  }, [])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(spd, DURATION * 1000)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    if (state !== 'running') return
    const id = setInterval(() => {
      const elapsed = (performance.now() - startTimeRef.current) / 1000
      const left = Math.max(0, DURATION - elapsed)
      setTimeLeft(parseFloat(left.toFixed(1)))
      if (left <= 0) {
        clearInterval(id)
        const s = Math.round(totalScrollRef.current / DURATION)
        setSpd(s)
        stateRef.current = 'finished'
        setState('finished')
      }
    }, 100)
    return () => clearInterval(id)
  }, [state])

  const handleScroll = useCallback(() => {
    if (stateRef.current !== 'running') return
    const el = scrollRef.current
    if (!el) return
    const cur = el.scrollTop
    const delta = Math.abs(cur - lastScrollRef.current)
    lastScrollRef.current = cur
    totalScrollRef.current += delta
    setScrollPx(Math.round(totalScrollRef.current))
  }, [])

  const getRating = (s: number) => {
    if (s >= 3000) return { label: 'Lightning Fast! ⚡', color: 'text-purple-600' }
    if (s >= 1500) return { label: 'Above Average', color: 'text-blue-600' }
    if (s >= 700) return { label: 'Average', color: 'text-emerald-600' }
    return { label: 'Slow & Steady', color: 'text-yellow-600' }
  }

  const shareScore = () => {
    const text = `I scroll at ${spd.toLocaleString()} px/s on ToolsBracker's Scroll Speed Test! 📜 toolsbracker.com/scroll-speed`
    if (navigator.share) navigator.share({ title: 'My Scroll Speed', text })
    else navigator.clipboard.writeText(text)
  }

  const rating = getRating(spd)

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">📜</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Scroll Speed Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Scroll through the box as fast as you can for 5 seconds. Use your mouse wheel, trackpad, or touch scroll.</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {state === 'countdown' && (
        <div className="w-full min-h-[200px] rounded-2xl bg-[#0f0f1a] flex flex-col items-center justify-center gap-2">
          <div className="text-8xl font-extrabold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{countdown}</div>
          <p className="text-[#4a5568] text-sm">Get ready to scroll!</p>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#667eea]">{scrollPx.toLocaleString()}px scrolled</span>
            <span className={`font-extrabold text-xl ${timeLeft <= 2 ? 'text-red-500' : 'text-[#1a1a2e]'}`} style={{ fontFamily: 'var(--font-space-grotesk)' }}>{timeLeft}s</span>
          </div>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="h-52 overflow-y-scroll rounded-2xl border-2 border-[#667eea] bg-[#f8f9ff] p-4"
            style={{ scrollBehavior: 'auto' }}
          >
            {Array.from({ length: 60 }, (_, i) => (
              <div key={i} className="py-1 text-sm text-[#4a5568] border-b border-[#e2e8f0]">
                Scroll fast! — Line {i + 1} of 60
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-[#4a5568]">Scroll up and down as fast as possible!</p>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">📜</span>
          <div className="text-center">
            <div className="text-5xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{spd.toLocaleString()}</div>
            <div className="text-sm text-[#4a5568] mt-1">pixels per second</div>
            <div className={`text-base font-bold mt-2 ${rating.color}`}>{rating.label}</div>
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

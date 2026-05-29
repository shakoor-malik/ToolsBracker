'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type State = 'idle' | 'showing' | 'clicking' | 'correct' | 'wrong'
const GRID = 25 // 5x5

function generateLayout(count: number) {
  const positions = Array.from({ length: GRID }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, count)
  const map: Record<number, number> = {}
  positions.forEach((pos, i) => { map[pos] = i + 1 })
  return map
}

export default function ChimpTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [level, setLevel] = useState(4)
  const [layout, setLayout] = useState<Record<number, number>>({})
  const [hidden, setHidden] = useState(false)
  const [nextExpected, setNextExpected] = useState(1)
  const [maxLevel, setMaxLevel] = useState(0)
  const [flashCell, setFlashCell] = useState<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scoreFiredRef = useRef(false)

  const startLevel = useCallback((lvl: number) => {
    const lay = generateLayout(lvl)
    setLayout(lay)
    setHidden(false)
    setNextExpected(1)
    setState('showing')
    timerRef.current = setTimeout(() => {
      setHidden(true)
      setState('clicking')
    }, 1500 + lvl * 300)
  }, [])

  const start = useCallback(() => {
    setMaxLevel(0)
    startLevel(4)
    setLevel(4)
  }, [startLevel])

  const handleCell = useCallback((pos: number) => {
    if (state !== 'clicking') return
    const num = layout[pos]
    if (num === undefined) { setState('wrong'); setMaxLevel(level - 1); return }
    if (num !== nextExpected) { setState('wrong'); setMaxLevel(level - 1); return }
    setFlashCell(pos)
    setTimeout(() => setFlashCell(null), 200)
    if (num === level) {
      // Correct round
      setState('correct')
      setMaxLevel(level)
      const next = level + 1
      setLevel(next)
      timerRef.current = setTimeout(() => startLevel(next), 800)
    } else {
      setNextExpected(num + 1)
    }
  }, [state, layout, nextExpected, level, startLevel])

  useEffect(() => {
    if (state === 'wrong' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(maxLevel)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const shareScore = () => {
    const text = `I reached level ${maxLevel} on the Chimp Test on ToolsBracker! Can you beat a chimpanzee? 👉 toolsbracker.com/chimp-test`
    if (navigator.share) navigator.share({ title: 'My Chimp Test Score', text })
    else navigator.clipboard.writeText(text)
  }

  const getRating = (lvl: number) => {
    if (lvl >= 9) return { label: 'Chimp Level 🐒', color: 'text-purple-600' }
    if (lvl >= 7) return { label: 'Excellent', color: 'text-blue-600' }
    if (lvl >= 5) return { label: 'Average', color: 'text-emerald-600' }
    return { label: 'Keep Practicing', color: 'text-yellow-600' }
  }

  const rating = getRating(maxLevel)

  return (
    <div className="flex flex-col gap-5 select-none">
      {state !== 'idle' && state !== 'wrong' && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#4a5568] font-semibold">
            {state === 'showing' ? 'Memorize the positions…' : state === 'clicking' ? `Click ${nextExpected} of ${level}` : 'Correct! Next…'}
          </span>
          <span className="font-bold text-[#667eea]">Level {level} ({level} numbers)</span>
        </div>
      )}

      {state === 'idle' && (
        <div className="w-full min-h-[180px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3 text-[#667eea]">
          <span className="text-4xl">🐒</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Chimp Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-xs px-4">Numbers appear briefly, then get hidden. Click them in order from 1 upward.</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {(state === 'showing' || state === 'clicking' || state === 'correct') && (
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: GRID }, (_, i) => {
            const num = layout[i]
            const isFlash = flashCell === i
            return (
              <div
                key={i}
                onClick={() => handleCell(i)}
                className={[
                  'h-14 rounded-xl flex items-center justify-center font-extrabold text-lg transition-all duration-100 cursor-pointer',
                  isFlash ? 'bg-emerald-400 text-white scale-90' :
                  num !== undefined
                    ? hidden
                      ? 'bg-[#667eea] hover:bg-[#764ba2] text-transparent active:scale-95'
                      : 'bg-[#f0f4ff] border-2 border-[#667eea]/30 text-[#1a1a2e]'
                    : hidden
                      ? 'bg-[#f0f4ff] border border-[#e2e8f0] hover:bg-[#e8ecff] active:scale-95'
                      : 'bg-[#f8f9ff] border border-[#e2e8f0] cursor-default',
                ].join(' ')}
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {!hidden && num !== undefined ? num : ''}
              </div>
            )
          })}
        </div>
      )}

      {state === 'wrong' && (
        <div className="w-full rounded-2xl border-2 border-red-300 bg-red-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">❌</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Level {maxLevel}</div>
            <div className={`text-base font-bold mt-1 ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">You reached {maxLevel} numbers</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={start} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-red-300 text-red-600 font-semibold hover:bg-red-50 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              Share Score
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

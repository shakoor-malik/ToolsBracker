'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type State = 'idle' | 'showing' | 'inputting' | 'correct' | 'wrong'

const COLORS = ['bg-red-400','bg-blue-400','bg-emerald-400','bg-yellow-400','bg-purple-400','bg-orange-400']
const GRID_SIZE = 6

function getRating(level: number) {
  if (level >= 15) return { label: 'Memory Master', color: 'text-purple-600' }
  if (level >= 10) return { label: 'Excellent', color: 'text-blue-600' }
  if (level >= 7)  return { label: 'Good', color: 'text-emerald-600' }
  if (level >= 5)  return { label: 'Average', color: 'text-yellow-600' }
  return { label: 'Keep Practicing', color: 'text-[#4a5568]' }
}

export default function SequenceMemory({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [sequence, setSequence] = useState<number[]>([])
  const [userInput, setUserInput] = useState<number[]>([])
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [maxLevel, setMaxLevel] = useState(0)
  const [wrongIdx, setWrongIdx] = useState<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scoreFiredRef = useRef(false)

  const playSequence = useCallback((seq: number[]) => {
    setState('showing')
    setUserInput([])
    let i = 0
    const step = () => {
      if (i >= seq.length) {
        setHighlighted(null)
        setTimeout(() => setState('inputting'), 300)
        return
      }
      setHighlighted(seq[i])
      timerRef.current = setTimeout(() => {
        setHighlighted(null)
        i++
        timerRef.current = setTimeout(step, 300)
      }, 600)
    }
    timerRef.current = setTimeout(step, 400)
  }, [])

  const startGame = useCallback(() => {
    setMaxLevel(0)
    setWrongIdx(null)
    const first = [Math.floor(Math.random() * GRID_SIZE)]
    setSequence(first)
    playSequence(first)
  }, [playSequence])

  const handleTile = useCallback((idx: number) => {
    if (state !== 'inputting') return
    const newInput = [...userInput, idx]
    setUserInput(newInput)
    const pos = newInput.length - 1

    if (newInput[pos] !== sequence[pos]) {
      // Wrong
      setWrongIdx(idx)
      setMaxLevel(sequence.length - 1)
      setState('wrong')
      return
    }

    if (newInput.length === sequence.length) {
      // Correct — next level
      const nextSeq = [...sequence, Math.floor(Math.random() * GRID_SIZE)]
      setState('correct')
      setMaxLevel(sequence.length)
      timerRef.current = setTimeout(() => {
        setSequence(nextSeq)
        playSequence(nextSeq)
      }, 800)
    }
  }, [state, userInput, sequence, playSequence])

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

  useEffect(() => () => clearTimeout(timerRef.current!), [])

  const rating = getRating(maxLevel)

  const shareScore = () => {
    const text = `I reached level ${maxLevel} in the Sequence Memory Test on ToolsBracker! Can you beat it? 👉 toolsbracker.com/sequence-memory`
    if (navigator.share) navigator.share({ title: 'My Sequence Memory Score', text })
    else navigator.clipboard.writeText(text)
  }

  const progressSteps = Math.max(sequence.length, maxLevel + 1)

  return (
    <div className="flex flex-col gap-5 select-none">
      {/* Level indicator */}
      {state !== 'idle' && state !== 'wrong' && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[#4a5568]">
            {state === 'showing' ? 'Watch the sequence…' : state === 'inputting' ? `Repeat: ${userInput.length}/${sequence.length}` : state === 'correct' ? 'Correct! Next…' : ''}
          </span>
          <span className="text-sm font-semibold text-[#667eea]">Level {sequence.length}</span>
        </div>
      )}

      {state === 'idle' && (
        <div className="w-full min-h-[180px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎮</span>
          <span className="font-bold text-lg text-[#1a1a2e]">Sequence Memory</span>
          <span className="text-sm text-[#4a5568] text-center max-w-xs">Watch the squares light up, then click them in the same order.</span>
          <button onClick={startGame} className="mt-2 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">
            Start
          </button>
        </div>
      )}

      {/* Grid */}
      {state !== 'idle' && state !== 'wrong' && (
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: GRID_SIZE }, (_, i) => {
            const isHighlighted = highlighted === i
            const isClickable = state === 'inputting'
            return (
              <button
                key={i}
                onClick={() => handleTile(i)}
                disabled={!isClickable}
                className={[
                  'h-20 rounded-2xl border-2 transition-all duration-100 font-bold text-white text-lg',
                  isHighlighted
                    ? `${COLORS[i]} border-white scale-95 shadow-[0_0_20px_rgba(255,255,255,0.5)]`
                    : isClickable
                      ? `${COLORS[i]} opacity-70 border-transparent hover:opacity-90 active:scale-95 cursor-pointer`
                      : `${COLORS[i]} opacity-40 border-transparent cursor-default`,
                ].join(' ')}
              />
            )
          })}
        </div>
      )}

      {/* Wrong / Result */}
      {state === 'wrong' && (
        <div className="w-full rounded-2xl border-2 border-red-300 bg-red-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">❌</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Level {maxLevel}</div>
            <div className={`text-base font-bold mt-1 ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">You remembered {maxLevel} steps correctly</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={startGame} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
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

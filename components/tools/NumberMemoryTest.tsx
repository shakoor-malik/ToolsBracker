'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type State = 'idle' | 'showing' | 'inputting' | 'correct' | 'wrong'

function generateSequence(length: number): string {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('')
}

function getRating(digits: number) {
  if (digits >= 12) return { label: 'Memory Champion', color: 'text-purple-600' }
  if (digits >= 9)  return { label: 'Above Average', color: 'text-blue-600' }
  if (digits >= 7)  return { label: 'Average', color: 'text-emerald-600' }
  if (digits >= 5)  return { label: 'Below Average', color: 'text-yellow-600' }
  return { label: 'Keep Practicing', color: 'text-[#4a5568]' }
}

export default function NumberMemoryTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [level, setLevel] = useState(3)
  const [sequence, setSequence] = useState('')
  const [input, setInput] = useState('')
  const [maxLevel, setMaxLevel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scoreFiredRef = useRef(false)

  const showNext = useCallback((nextLevel: number) => {
    const seq = generateSequence(nextLevel)
    setSequence(seq)
    setInput('')
    setState('showing')
    // Display for (level * 0.6 + 1) seconds
    const displayTime = Math.round((nextLevel * 0.6 + 1) * 1000)
    timerRef.current = setTimeout(() => {
      setState('inputting')
      setTimeout(() => inputRef.current?.focus(), 50)
    }, displayTime)
  }, [])

  const startGame = useCallback(() => {
    setLevel(3)
    setMaxLevel(0)
    showNext(3)
  }, [showNext])

  const submitAnswer = useCallback(() => {
    if (input === sequence) {
      setState('correct')
      const nextLevel = level + 1
      setMaxLevel(nextLevel - 1)
      timerRef.current = setTimeout(() => {
        setLevel(nextLevel)
        showNext(nextLevel)
      }, 1000)
    } else {
      setMaxLevel(level - 1)
      setState('wrong')
    }
  }, [input, sequence, level, showNext])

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
    const text = `I remembered ${maxLevel} digits in a row on ToolsBracker's Number Memory Test! Can you beat it? 👉 toolsbracker.com/number-memory`
    if (navigator.share) navigator.share({ title: 'My Number Memory Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Level indicator */}
      {state !== 'idle' && state !== 'wrong' && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[#4a5568]">Level {level} — {level} digits</span>
          {maxLevel > 0 && <span className="text-sm font-semibold text-[#667eea]">Best: {maxLevel}</span>}
        </div>
      )}

      {/* Main area */}
      <div className={[
        'w-full min-h-[200px] rounded-2xl border-2 flex flex-col items-center justify-center gap-4 p-8 transition-all',
        state === 'showing' ? 'bg-[#1a1a2e] border-[#667eea]' : 'bg-[#f0f4ff] border-dashed border-[#667eea]/40',
      ].join(' ')}>

        {state === 'idle' && (
          <div className="flex flex-col items-center gap-3 text-[#667eea]">
            <span className="text-4xl">🧠</span>
            <span className="font-bold text-lg text-[#1a1a2e]">Number Memory Test</span>
            <span className="text-sm text-[#4a5568] text-center">A sequence of numbers will appear briefly. Memorize it, then type it back.</span>
            <button onClick={startGame} className="mt-2 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">
              Start
            </button>
          </div>
        )}

        {state === 'showing' && (
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs font-bold tracking-widest uppercase text-[#667eea]">Memorize</span>
            <div className="text-5xl font-extrabold text-white tracking-[0.15em]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {sequence}
            </div>
          </div>
        )}

        {state === 'inputting' && (
          <div className="flex flex-col items-center gap-4 w-full">
            <span className="text-sm font-bold text-[#4a5568]">Type the number sequence:</span>
            <input
              ref={inputRef}
              type="text"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => { if (e.key === 'Enter') submitAnswer() }}
              maxLength={level}
              className="w-full max-w-xs border-2 border-[#667eea] rounded-2xl px-5 py-3 text-2xl font-bold text-center tracking-[0.3em] outline-none bg-white text-[#1a1a2e]"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              onClick={submitAnswer}
              disabled={input.length === 0}
              className="px-8 py-2.5 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors disabled:opacity-40"
            >
              Submit
            </button>
          </div>
        )}

        {state === 'correct' && (
          <div className="flex flex-col items-center gap-2 text-emerald-600">
            <span className="text-4xl">✅</span>
            <span className="font-bold text-lg">Correct! Next level…</span>
          </div>
        )}
      </div>

      {/* Wrong / Result */}
      {state === 'wrong' && (
        <div className="w-full rounded-2xl border-2 border-red-300 bg-red-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">❌</span>
          <div className="text-center">
            <div className="text-sm text-[#4a5568]">The sequence was: <span className="font-bold text-[#1a1a2e] tracking-widest">{sequence}</span></div>
            <div className="text-sm text-[#4a5568] mt-1">You entered: <span className="font-bold text-red-500 tracking-widest">{input}</span></div>
          </div>
          <div className="text-center mt-2">
            <div className="rd-result-number text-[#1a1a2e]">{maxLevel}<span className="text-2xl font-semibold text-[#4a5568] ml-2">digits</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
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

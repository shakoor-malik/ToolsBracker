'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'
import { typingStrings, type TypingStrings } from '@/lib/tool-i18n'

const PASSAGES = [
  'The quick brown fox jumps over the lazy dog while the bright morning sun rises slowly over the quiet hills in the distance.',
  'Gaming requires fast reflexes sharp focus and precise movements that can only be developed through consistent daily practice and patience.',
  'Speed typing is a skill that improves with regular practice. Start slow and focus on accuracy before you push for higher words per minute.',
  'Reaction time is the interval between a stimulus and your response. Competitive gamers train daily to keep their reaction time below two hundred milliseconds.',
  'Click speed tests measure how many times per second you can click your mouse button. The average gamer scores between six and eight clicks per second.',
]

type GameState = 'idle' | 'running' | 'finished'

function getRating(wpm: number, t: TypingStrings) {
  if (wpm >= 100) return { label: t.ratings.pro, color: 'text-purple-600' }
  if (wpm >= 70)  return { label: t.ratings.fast, color: 'text-blue-600' }
  if (wpm >= 50)  return { label: t.ratings.average, color: 'text-emerald-600' }
  if (wpm >= 30)  return { label: t.ratings.slow, color: 'text-yellow-600' }
  return { label: t.ratings.practice, color: 'text-[#4a5568]' }
}

export default function TypingSpeedTest({ onClose: _onClose, onScore, lang = 'en' }: ToolProps) {
  const t = typingStrings(lang)
  const passages = lang === 'pt' && t.passages.length ? t.passages : PASSAGES
  const [gameState, setGameState] = useState<GameState>('idle')
  const [passageIdx] = useState(() => Math.floor(Math.random() * passages.length))
  const [input, setInput] = useState('')
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [timeLeft, setTimeLeft] = useState(60)
  const inputRef = useRef<HTMLInputElement>(null)
  const startTimeRef = useRef<number>(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const scoreFiredRef = useRef(false)

  const passage = passages[passageIdx]

  const finish = useCallback((typed: string, elapsed: number) => {
    clearInterval(timerRef.current!)
    const words = typed.trim().split(/\s+/).filter(Boolean).length
    const minutes = elapsed / 60000
    const finalWpm = minutes > 0 ? Math.round(words / minutes) : 0
    const correct = typed.split('').filter((c, i) => c === passage[i]).length
    const finalAcc = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100
    setWpm(finalWpm)
    setAccuracy(finalAcc)
    setGameState('finished')
  }, [passage])

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    if (gameState === 'idle') {
      setGameState('running')
      startTimeRef.current = performance.now()
      setTimeLeft(60)
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!)
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    setInput(val)
    if (val.length >= passage.length) {
      const elapsed = performance.now() - startTimeRef.current
      finish(val, elapsed)
    }
  }, [gameState, passage, finish])

  // Finish when timer runs out
  useEffect(() => {
    if (timeLeft === 0 && gameState === 'running') {
      const elapsed = performance.now() - startTimeRef.current
      finish(input, elapsed)
    }
  }, [timeLeft, gameState, input, finish])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(wpm, 60 * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    setInput('')
    setWpm(0)
    setAccuracy(100)
    setTimeLeft(60)
  }, [])

  const rating = getRating(wpm, t)

  const shareScore = () => {
    const text = t.shareText(wpm, accuracy)
    if (navigator.share) navigator.share({ title: t.shareTitle, text })
    else navigator.clipboard.writeText(text)
  }

  // Render passage with char coloring
  const renderPassage = () => {
    return passage.split('').map((char, i) => {
      let cls = 'text-[#4a5568]'
      if (i < input.length) {
        cls = input[i] === char ? 'text-emerald-600' : 'text-red-500 bg-red-50'
      } else if (i === input.length) {
        cls = 'text-[#1a1a2e] border-b-2 border-[#667eea]'
      }
      return <span key={i} className={cls}>{char}</span>
    })
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: t.wpmLabel, value: wpm },
          { label: t.accuracy, value: `${accuracy}%` },
          { label: t.timeLeft, value: `${timeLeft}s` },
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
          style={{ width: gameState === 'idle' ? '100%' : `${(timeLeft / 60) * 100}%` }} />
      </div>

      {gameState !== 'finished' && (
        <>
          {/* Passage */}
          <div className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-5 font-mono text-[15px] leading-relaxed tracking-wide">
            {renderPassage()}
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            value={input}
            onChange={handleInput}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            placeholder={gameState === 'idle' ? t.placeholder : ''}
            className="w-full border-2 border-[#e2e8f0] focus:border-[#667eea] rounded-2xl px-5 py-3 text-[15px] font-mono outline-none transition-colors bg-white"
          />
        </>
      )}

      {/* Result */}
      {gameState === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">⌨️</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{wpm}<span className="text-2xl font-semibold text-[#4a5568] ml-1">{t.wpmLabel}</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">{t.accuracyLine(accuracy)}</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={tryAgain} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">{t.tryAgain}</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              {t.shareScore}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

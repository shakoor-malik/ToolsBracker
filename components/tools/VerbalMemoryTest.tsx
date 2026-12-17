'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import type { ToolProps } from '@/lib/types'

const WORD_POOL = [
  'apple','bridge','cloud','dance','eagle','forest','garden','house','island','jungle',
  'kite','lamp','mirror','night','ocean','piano','queen','river','stone','table',
  'umbrella','valley','window','yellow','zebra','arrow','bottle','candle','desert','engine',
  'feather','globe','hammer','igloo','jacket','kettle','lemon','marble','needle','orange',
  'pillow','quartz','rocket','silver','tiger','useful','violet','wallet','xylem','yogurt',
]

type State = 'idle' | 'running' | 'finished'

export default function VerbalMemoryTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [word, setWord] = useState('')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  // Mirror of seenRef.current.size for rendering. seenRef stays the source of
  // truth for game logic; this reactive copy is updated wherever seen changes,
  // so the UI never reads a ref during render.
  const [seenCount, setSeenCount] = useState(0)
  const seenRef = useRef<Set<string>>(new Set())
  const poolRef = useRef<string[]>([])
  const scoreRef = useRef(0)
  const livesRef = useRef(3)
  const scoreFiredRef = useRef(false)

  const nextWord = useCallback(() => {
    const seen = seenRef.current
    const pool = poolRef.current
    // 40% chance show a seen word (if any seen)
    if (seen.size > 0 && Math.random() < 0.4) {
      const seenArr = Array.from(seen)
      setWord(seenArr[Math.floor(Math.random() * seenArr.length)])
    } else {
      const unseen = pool.filter((w) => !seen.has(w))
      if (unseen.length === 0) { setState('finished'); return }
      const w = unseen[Math.floor(Math.random() * unseen.length)]
      setWord(w)
    }
  }, [])

  const start = useCallback(() => {
    seenRef.current = new Set()
    poolRef.current = [...WORD_POOL].sort(() => Math.random() - 0.5)
    scoreRef.current = 0
    livesRef.current = 3
    setScore(0)
    setLives(3)
    setSeenCount(0)
    setState('running')
    const w = poolRef.current[0]
    setWord(w)
  }, [])

  const answer = useCallback((choice: 'seen' | 'new') => {
    const seen = seenRef.current
    const correct = choice === 'seen' ? seen.has(word) : !seen.has(word)
    if (correct) {
      seen.add(word)
      setSeenCount(seen.size)
      scoreRef.current += 1
      setScore(scoreRef.current)
      nextWord()
    } else {
      livesRef.current -= 1
      setLives(livesRef.current)
      if (livesRef.current <= 0) {
        setState('finished')
      } else {
        seen.add(word)
        setSeenCount(seen.size)
        nextWord()
      }
    }
  }, [word, nextWord])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(score)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (state !== 'running') return
      if (e.key === 's' || e.key === 'S') answer('seen')
      if (e.key === 'n' || e.key === 'N') answer('new')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state, answer])

  const shareScore = () => {
    const text = `I scored ${score} in the Verbal Memory Test on ToolsBracker! Can you beat it? 👉 toolsbracker.com/verbal-memory`
    if (navigator.share) navigator.share({ title: 'My Verbal Memory Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-6 select-none">
      {state !== 'idle' && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Score', value: score },
            { label: 'Lives', value: '❤️'.repeat(lives) || '💀' },
            { label: 'Words Seen', value: seenCount },
          ].map((s) => (
            <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
              <div className="text-2xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-4 text-[#667eea]">
          <span className="text-4xl">📝</span>
          <div className="text-center px-6">
            <p className="font-bold text-lg text-[#1a1a2e]">Verbal Memory Test</p>
            <p className="text-sm text-[#4a5568] mt-1">Click <strong>SEEN</strong> if you&apos;ve seen the word before, <strong>NEW</strong> if not. 3 lives.</p>
            <p className="text-xs text-[#4a5568] mt-1 opacity-70">Shortcut: S = Seen, N = New</p>
          </div>
          <button onClick={start} className="px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col items-center gap-6">
          <div className="w-full min-h-[140px] rounded-2xl border-2 border-[#667eea]/30 bg-[#f0f4ff] flex items-center justify-center">
            <span className="text-4xl font-extrabold text-[#1a1a2e] tracking-wide" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{word}</span>
          </div>
          <div className="flex gap-4 w-full">
            <button onClick={() => answer('seen')} className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-bold text-lg hover:opacity-90 active:scale-95 transition-all shadow-[0_4px_12px_rgba(102,126,234,0.3)]">
              SEEN <span className="text-xs font-normal opacity-70 ml-1">[S]</span>
            </button>
            <button onClick={() => answer('new')} className="flex-1 py-4 rounded-2xl bg-white border-2 border-[#e2e8f0] text-[#1a1a2e] font-bold text-lg hover:border-[#667eea] hover:bg-[#f0f4ff] active:scale-95 transition-all">
              NEW <span className="text-xs font-normal opacity-70 ml-1">[N]</span>
            </button>
          </div>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">📝</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{score}<span className="text-2xl font-semibold text-[#4a5568] ml-2">correct</span></div>
            <div className="text-sm text-[#4a5568] mt-1">{seenCount} words remembered</div>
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

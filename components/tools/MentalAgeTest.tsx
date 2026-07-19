'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const QUESTIONS = [
  { q: 'How many months have 28 days?', options: ['1', '2', '4', '12'], answer: '12', explanation: 'All 12 months have at least 28 days.' },
  { q: 'A farmer has 17 sheep. All but 9 run away. How many are left?', options: ['8', '9', '17', '0'], answer: '9', explanation: '"All but 9" means 9 remain.' },
  { q: 'What is half of 2 + 2?', options: ['2', '3', '1', '4'], answer: '3', explanation: 'Half of 2 is 1, plus 2 equals 3.' },
  { q: 'Which is heavier: a kilogram of steel or a kilogram of feathers?', options: ['Steel', 'Feathers', 'Same', 'Depends'], answer: 'Same', explanation: 'Both weigh exactly 1 kilogram.' },
  { q: 'How many 2-cent stamps in a dozen?', options: ['6', '12', '24', '2'], answer: '12', explanation: 'A dozen is always 12, regardless of value.' },
  { q: 'A bat and ball cost $1.10. Bat costs $1 more than ball. Ball costs?', options: ['$0.10', '$0.05', '$0.15', '$0.50'], answer: '$0.05', explanation: 'Ball = $0.05, Bat = $1.05. Total = $1.10.' },
  { q: 'Lily pads double every day. Full pond in 48 days. Half-full on day?', options: ['24', '36', '47', '12'], answer: '47', explanation: 'If full on day 48, it was half-full on day 47.' },
  { q: 'You have a 3L and 5L jug. How to measure exactly 4L?', options: ['Possible', 'Impossible', 'Need bigger jug', 'Only with math'], answer: 'Possible', explanation: 'Fill 5L, pour into 3L, empty 3L, pour remainder, refill 5L, top up 3L — 4L remains.' },
]

type State = 'idle' | 'running' | 'finished'

function calcMentalAge(score: number, totalMs: number): number {
  const avgMs = totalMs / QUESTIONS.length
  const base = 8 + score * 2
  const speedBonus = avgMs < 5000 ? 3 : avgMs < 10000 ? 1 : 0
  return Math.min(45, Math.max(8, base + speedBonus))
}

export default function MentalAgeTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [qIdx, setQIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [mentalAge, setMentalAge] = useState(0)
  const totalMsRef = useRef(0)
  const qStartRef = useRef(0)
  const scoreFiredRef = useRef(false)

  const start = useCallback(() => {
    setQIdx(0)
    setScore(0)
    setSelected(null)
    totalMsRef.current = 0
    qStartRef.current = performance.now()
    setState('running')
  }, [])

  const handleAnswer = useCallback((opt: string) => {
    if (selected !== null) return
    setSelected(opt)
    const elapsed = performance.now() - qStartRef.current
    totalMsRef.current += elapsed
    const isCorrect = opt === QUESTIONS[qIdx].answer
    const newScore = isCorrect ? score + 1 : score
    if (isCorrect) setScore(newScore)

    setTimeout(() => {
      if (qIdx + 1 >= QUESTIONS.length) {
        setMentalAge(calcMentalAge(newScore, totalMsRef.current))
        setState('finished')
      } else {
        setQIdx(qIdx + 1)
        setSelected(null)
        qStartRef.current = performance.now()
      }
    }, 1000)
  }, [selected, qIdx, score])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(mentalAge)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const shareScore = () => {
    const text = `My mental age is ${mentalAge} according to ToolsBracker's Mental Age Test! (${score}/${QUESTIONS.length} correct) 👉 toolsbracker.com/mental-age-test`
    if (navigator.share) navigator.share({ title: 'My Mental Age', text })
    else navigator.clipboard.writeText(text)
  }

  const q = QUESTIONS[qIdx]

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3 text-[#667eea]">
          <span className="text-4xl">🧪</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Mental Age Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">{QUESTIONS.length} quick logic puzzles. Answer as fast and accurately as possible.</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start Test</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#4a5568] font-semibold">Question {qIdx + 1} of {QUESTIONS.length}</span>
            <div className="flex gap-1">{QUESTIONS.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < qIdx ? 'bg-[#667eea]' : i === qIdx ? 'bg-[#764ba2]' : 'bg-[#e2e8f0]'}`} />
            ))}</div>
          </div>
          <div className="bg-[#f0f4ff] border-2 border-[#667eea]/20 rounded-2xl p-5">
            <p className="font-semibold text-[#1a1a2e] text-base">{q.q}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt) => {
              const isSelected = selected === opt
              const isCorrect = opt === q.answer
              let cls = 'border-[#e2e8f0] bg-white text-[#1a1a2e] hover:border-[#667eea] hover:bg-[#f0f4ff]'
              if (isSelected && isCorrect) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700'
              else if (isSelected && !isCorrect) cls = 'border-red-400 bg-red-50 text-red-700'
              else if (selected !== null && isCorrect) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700'
              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={selected !== null}
                  className={`border-2 rounded-2xl p-3 font-semibold text-sm transition-colors text-left ${cls}`}
                >{opt}</button>
              )
            })}
          </div>
          {selected && (
            <div className="text-sm text-[#4a5568] bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl px-4 py-3">
              💡 {q.explanation}
            </div>
          )}
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🧪</span>
          <div className="text-center">
            <div className="text-sm text-[#4a5568] mb-1">Your estimated mental age</div>
            <div className="text-5xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{mentalAge}</div>
            <div className="text-sm text-[#4a5568] mt-1">{score}/{QUESTIONS.length} correct answers</div>
            <div className="text-xs text-[#4a5568] mt-2 opacity-70 max-w-xs mx-auto">
              Just for fun — this is an entertainment quiz, not a psychological or cognitive assessment.
            </div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={start} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              Share Result
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

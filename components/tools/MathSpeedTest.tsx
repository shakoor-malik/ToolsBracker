'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import type { ToolProps } from '@/lib/types'

const DURATION = 60
type Op = '+' | '-' | '×' | '÷'
interface Problem { display: string; answer: number }

function gen(): Problem {
  const ops: Op[] = ['+', '-', '×', '÷']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a: number, b: number, answer: number
  switch (op) {
    case '+': a = Math.floor(Math.random() * 50) + 1; b = Math.floor(Math.random() * 50) + 1; answer = a + b; break
    case '-': a = Math.floor(Math.random() * 50) + 10; b = Math.floor(Math.random() * a) + 1; answer = a - b; break
    case '×': a = Math.floor(Math.random() * 12) + 2; b = Math.floor(Math.random() * 12) + 2; answer = a * b; break
    default:  b = Math.floor(Math.random() * 9) + 2; answer = Math.floor(Math.random() * 12) + 1; a = b * answer
  }
  return { display: `${a} ${op} ${b} = ?`, answer }
}

type State = 'idle' | 'running' | 'finished'

export default function MathSpeedTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [problem, setProblem] = useState<Problem>(gen())
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const [flash, setFlash] = useState<'correct' | 'wrong' | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const scoreRef = useRef(0)
  const scoreFiredRef = useRef(false)

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(score, DURATION * 1000)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    if (state !== 'running') return
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(id); setState('finished'); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [state])

  const start = useCallback(() => {
    scoreRef.current = 0
    setScore(0); setWrong(0); setTimeLeft(DURATION); setInput(''); setProblem(gen()); setFlash(null)
    setState('running')
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [])

  const submit = useCallback(() => {
    if (state !== 'running') return
    const val = parseInt(input, 10)
    if (isNaN(val)) return
    if (val === problem.answer) {
      scoreRef.current += 1; setScore(scoreRef.current); setFlash('correct')
    } else {
      setWrong((w) => w + 1); setFlash('wrong')
    }
    setInput(''); setProblem(gen())
    setTimeout(() => setFlash(null), 300)
    inputRef.current?.focus()
  }, [state, input, problem])

  const shareScore = () => {
    const text = `I answered ${score} math problems in 60 seconds on ToolsBracker! ➕ toolsbracker.com/math-speed-test`
    if (navigator.share) navigator.share({ title: 'My Math Speed Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">➕</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Math Speed Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Solve as many arithmetic problems as possible in 60 seconds. Type your answer and press Enter.</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <div className="bg-[#f0f4ff] border border-[#667eea]/20 rounded-xl px-3 py-1.5 text-center">
                <div className="text-xs text-[#4a5568]">Correct</div>
                <div className="font-extrabold text-[#667eea]">{score}</div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-1.5 text-center">
                <div className="text-xs text-[#4a5568]">Wrong</div>
                <div className="font-extrabold text-red-500">{wrong}</div>
              </div>
            </div>
            <div className={`text-2xl font-extrabold ${timeLeft <= 10 ? 'text-red-500' : 'text-[#1a1a2e]'}`} style={{ fontFamily: 'var(--font-space-grotesk)' }}>{timeLeft}s</div>
          </div>

          <div className={[
            'rounded-2xl p-8 flex items-center justify-center border-2 transition-colors duration-150',
            flash === 'correct' ? 'bg-emerald-100 border-emerald-400' :
            flash === 'wrong' ? 'bg-red-100 border-red-300' :
            'bg-[#f0f4ff] border-[#667eea]/20',
          ].join(' ')}>
            <span className="text-3xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{problem.display}</span>
          </div>

          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
              className="flex-1 border-2 border-[#e2e8f0] rounded-xl px-4 py-3 text-xl font-bold text-center focus:border-[#667eea] outline-none"
              placeholder="Answer"
              autoFocus
            />
            <button onClick={submit} className="px-6 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">↵</button>
          </div>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">➕</span>
          <div className="text-center">
            <div className="text-5xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{score}</div>
            <div className="text-sm text-[#4a5568] mt-1">correct in 60 seconds</div>
            <div className={`text-base font-bold mt-2 ${score >= 40 ? 'text-purple-600' : score >= 25 ? 'text-blue-600' : score >= 15 ? 'text-emerald-600' : 'text-yellow-600'}`}>
              {score >= 40 ? 'Math Genius! 🧠' : score >= 25 ? 'Excellent!' : score >= 15 ? 'Good job!' : 'Keep practicing!'}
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

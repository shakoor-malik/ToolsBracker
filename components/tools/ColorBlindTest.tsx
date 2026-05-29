'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

// Simplified Ishihara-style plates: [background hue, figure hue, answer, options]
const PLATES = [
  { id: 1, answer: '12', options: ['12', '17', '74', "Can't see"], label: 'Red-green plate 1', bg: '#e8a87c', fg: '#7cb87c' },
  { id: 2, answer: '8', options: ['8', '3', '6', "Can't see"], label: 'Red-green plate 2', bg: '#7cb87c', fg: '#c87c7c' },
  { id: 3, answer: '29', options: ['70', '29', '9', "Can't see"], label: 'Red-green plate 3', bg: '#d4a84b', fg: '#7c9cc8' },
  { id: 4, answer: '5', options: ['5', '2', '8', "Can't see"], label: 'Blue-yellow plate', bg: '#a87cc8', fg: '#c8c87c' },
  { id: 5, answer: '74', options: ['21', '74', '17', "Can't see"], label: 'Red-green plate 4', bg: '#c8a87c', fg: '#7c9c7c' },
  { id: 6, answer: '7', options: ["Can't see", '7', '1', '4'], label: 'Hidden number', bg: '#c87c7c', fg: '#7cc87c' },
]

type State = 'idle' | 'running' | 'finished'

// Generate dot pattern SVG for a plate
function PlateSVG({ bg, fg, answer }: { bg: string; fg: string; answer: string }) {
  // Generate random dots, figure dots form the number shape (approximated)
  const dots: { x: number; y: number; r: number; isFig: boolean }[] = []
  const seed = parseInt(answer, 10) || 7

  for (let i = 0; i < 200; i++) {
    const angle = (i * 137.5 * Math.PI) / 180
    const radius = Math.sqrt(i) * 9
    const x = 100 + radius * Math.cos(angle)
    const y = 100 + radius * Math.sin(angle)
    if (x > 10 && x < 190 && y > 10 && y < 190) {
      const isFig = (i % (seed + 2)) < 3 && radius < 80
      dots.push({ x, y, r: 5 + (i % 4), isFig })
    }
  }

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full rounded-full">
      <circle cx="100" cy="100" r="98" fill="#d4c5b0" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.isFig ? fg : bg} opacity="0.9" />
      ))}
      {/* Number hint overlay — very faint, for testing */}
      <text x="100" y="115" textAnchor="middle" fontSize="52" fontWeight="900" fill={fg} opacity="0.18" fontFamily="serif">
        {answer}
      </text>
    </svg>
  )
}

export default function ColorBlindTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [plateIdx, setPlateIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [result, setResult] = useState<string>('')
  const scoreFiredRef = useRef(false)

  const start = useCallback(() => {
    setPlateIdx(0)
    setAnswers({})
    setResult('')
    setState('running')
  }, [])

  const handleAnswer = useCallback((opt: string) => {
    const plate = PLATES[plateIdx]
    const newAnswers = { ...answers, [plate.id]: opt }
    setAnswers(newAnswers)

    if (plateIdx + 1 >= PLATES.length) {
      const correct = PLATES.filter((p) => newAnswers[p.id] === p.answer).length
      const cantSee = PLATES.filter((p) => newAnswers[p.id] === "Can't see").length
      if (correct >= 5) setResult('Normal color vision — you correctly identified all or most plates.')
      else if (cantSee >= 3) setResult('Possible color vision deficiency detected. Consult an eye doctor for clinical diagnosis.')
      else setResult(`Possible mild color vision difference (${correct}/6 correct). Consider a clinical eye test for confirmation.`)
      setState('finished')
    } else {
      setPlateIdx(plateIdx + 1)
    }
  }, [plateIdx, answers])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      const correctCount = PLATES.filter((p) => answers[p.id] === p.answer).length
      onScore?.(correctCount)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const plate = PLATES[plateIdx]
  const correct = PLATES.filter((p) => answers[p.id] === p.answer).length

  const shareScore = () => {
    const text = `I took the Color Blind Test on ToolsBracker — ${correct}/6 correct! 👉 toolsbracker.com/color-blind-test`
    if (navigator.share) navigator.share({ title: 'My Color Blind Test Result', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">👁️</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Color Blind Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">6 Ishihara-style plates. Identify the number in each plate. Best taken in good lighting.</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start Test</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#4a5568] font-semibold">Plate {plateIdx + 1} of {PLATES.length}</span>
            <div className="flex gap-1">{PLATES.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < plateIdx ? 'bg-[#667eea]' : i === plateIdx ? 'bg-[#764ba2]' : 'bg-[#e2e8f0]'}`} />
            ))}</div>
          </div>
          <div className="w-48 h-48 mx-auto">
            <PlateSVG bg={plate.bg} fg={plate.fg} answer={plate.answer} />
          </div>
          <p className="text-center text-sm text-[#4a5568]">What number do you see?</p>
          <div className="grid grid-cols-2 gap-3">
            {plate.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="border-2 border-[#e2e8f0] bg-white text-[#1a1a2e] font-semibold py-3 rounded-2xl hover:border-[#667eea] hover:bg-[#f0f4ff] transition-colors"
              >{opt}</button>
            ))}
          </div>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">👁️</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{correct}/6</div>
            <div className="text-sm text-[#4a5568] mt-2 max-w-xs">{result}</div>
            <div className="text-xs text-[#4a5568] mt-2 opacity-70">This is a screening tool only — not a clinical diagnosis.</div>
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

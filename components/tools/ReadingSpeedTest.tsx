'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const PASSAGES = [
  {
    title: 'The Speed of Light',
    text: `The speed of light in a vacuum is approximately 299,792 kilometers per second, or about 186,282 miles per second. This cosmic speed limit means that light from the Sun takes about 8 minutes to reach Earth. When we gaze at distant stars, we are actually looking back in time — the light from a star 100 light-years away left its source a century ago. This incredible speed is not just a curiosity; it is fundamental to our understanding of the universe. Einstein's theory of special relativity, published in 1905, established that no object with mass can ever reach or exceed the speed of light, reshaping our entire understanding of space, time, and energy.`,
    question: 'How long does light from the Sun take to reach Earth?',
    answer: '8 minutes',
    options: ['4 minutes', '8 minutes', '24 minutes', '1 hour'],
  },
  {
    title: 'The Human Brain',
    text: `The human brain is one of the most complex structures in the known universe. Containing approximately 86 billion neurons, each connected to thousands of others, it forms a network of staggering complexity. These connections, called synapses, number in the hundreds of trillions. The brain consumes about 20 percent of the body's total energy despite representing only 2 percent of its weight. This remarkable organ is responsible for every thought, emotion, memory, and action. Modern neuroscience has revealed that the brain remains plastic throughout life — capable of forming new connections and reorganizing itself in response to learning and experience.`,
    question: 'What percentage of total body energy does the brain consume?',
    answer: '20%',
    options: ['2%', '10%', '20%', '50%'],
  },
  {
    title: 'Oceans of Earth',
    text: `The oceans cover more than 70 percent of Earth's surface and contain about 97 percent of all water on the planet. Despite being so vast and essential to life, we have explored less than 20 percent of Earth's oceans. The deepest known point, the Challenger Deep in the Mariana Trench, plunges to nearly 11 kilometers below sea level — deep enough to submerge Mount Everest with over a kilometer to spare. Ocean currents act as a global conveyor belt, distributing heat around the planet and regulating climate. The oceans also absorb about a quarter of all carbon dioxide released by human activities, playing a critical role in moderating climate change.`,
    question: "What percentage of Earth's surface do oceans cover?",
    answer: '70%',
    options: ['50%', '60%', '70%', '90%'],
  },
]

type State = 'idle' | 'reading' | 'answering' | 'finished'

export default function ReadingSpeedTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [passageIdx, setPassageIdx] = useState(0)
  const [wpm, setWpm] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [correct, setCorrect] = useState(false)
  const startRef = useRef(0)
  const scoreFiredRef = useRef(false)

  const passage = PASSAGES[passageIdx]
  const wordCount = passage.text.split(' ').length

  const start = useCallback(() => {
    const idx = Math.floor(Math.random() * PASSAGES.length)
    setPassageIdx(idx)
    setWpm(0)
    setSelectedAnswer(null)
    setCorrect(false)
    startRef.current = performance.now()
    setState('reading')
  }, [])

  const doneReading = useCallback(() => {
    const elapsed = (performance.now() - startRef.current) / 1000 / 60
    setWpm(Math.round(wordCount / elapsed))
    setState('answering')
  }, [wordCount])

  const handleAnswer = useCallback((opt: string) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(opt)
    setCorrect(opt === passage.answer)
    setTimeout(() => setState('finished'), 1000)
  }, [selectedAnswer, passage.answer])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(wpm)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const getRating = (w: number) => {
    if (w >= 600) return { label: 'Speed Reader! 📚', color: 'text-purple-600' }
    if (w >= 400) return { label: 'Above Average', color: 'text-blue-600' }
    if (w >= 250) return { label: 'Average', color: 'text-emerald-600' }
    return { label: 'Below Average', color: 'text-yellow-600' }
  }

  const rating = getRating(wpm)

  const shareScore = () => {
    const text = `My reading speed is ${wpm} WPM on ToolsBracker! 📖 toolsbracker.com/reading-speed`
    if (navigator.share) navigator.share({ title: 'My Reading Speed', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">📖</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Reading Speed Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Read the passage at your normal pace, click &quot;Done Reading,&quot; and answer a quick comprehension question.</p>
          <button onClick={start} className="rd-btn-xl mt-1 bg-[#667eea] text-white hover:bg-[#5a6fd8] transition-colors">Start Reading</button>
        </div>
      )}

      {state === 'reading' && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-5">
            <p className="font-bold text-[#1a1a2e] mb-3">{passage.title}</p>
            <p className="text-[#4a5568] leading-relaxed text-sm">{passage.text}</p>
          </div>
          <button onClick={doneReading} className="w-full py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Done Reading ✓</button>
        </div>
      )}

      {state === 'answering' && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#f0f4ff] border border-[#667eea]/20 rounded-2xl p-4 text-center">
            <div className="text-3xl font-extrabold text-[#667eea]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{wpm} WPM</div>
            <div className="text-sm text-[#4a5568] mt-1">Now answer a quick comprehension question</div>
          </div>
          <p className="font-semibold text-[#1a1a2e]">{passage.question}</p>
          <div className="grid grid-cols-2 gap-3">
            {passage.options.map((opt) => {
              let cls = 'border-[#e2e8f0] bg-white text-[#1a1a2e] hover:border-[#667eea]'
              if (selectedAnswer !== null) {
                if (opt === passage.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700'
                else if (opt === selectedAnswer) cls = 'border-red-400 bg-red-50 text-red-700'
                else cls = 'border-[#e2e8f0] bg-white text-[#4a5568] opacity-50'
              }
              return (
                <button key={opt} onClick={() => handleAnswer(opt)} disabled={selectedAnswer !== null}
                  className={`border-2 rounded-2xl py-3 font-semibold text-sm transition-colors ${cls}`}>{opt}</button>
              )
            })}
          </div>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">📖</span>
          <div className="text-center">
            <div className="rd-result-number text-[#1a1a2e]">{wpm}<span className="text-2xl font-semibold text-[#4a5568] ml-1">WPM</span></div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-1">Comprehension: {correct ? '✓ Correct' : '✗ Incorrect'}</div>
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

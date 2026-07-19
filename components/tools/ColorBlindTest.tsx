'use client'

import { useState, useCallback, useRef, useEffect, useMemo } from 'react'
import type { ToolProps } from '@/lib/types'

// ---------------------------------------------------------------------------
// Plate generation
//
// Each plate scatters dots across a circle. Dots whose centre falls inside the
// digit glyph take colors from the figure palette; all other dots take colors
// from the background palette. The two palettes are confusion-line pairs
// (red-green for deutan/protan plates, yellow-violet for the tritan plate) and
// both span the same lightness range, so the number can only be read by hue
// discrimination — never by brightness.
// ---------------------------------------------------------------------------

// 5x7 bitmap font, '#' = part of the digit
const DIGIT_FONT: Record<string, string[]> = {
  '0': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  '3': ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '..#..', '.#...', '.#...'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
}

// Confusion-line palettes. Figure and background palettes deliberately overlap
// in lightness so luminance gives nothing away.
const PALETTES = {
  // olive/yellow-green ground, orange/salmon figure (deutan/protan axis)
  redGreenA: {
    bg: ['#a3a860', '#8f9b52', '#b0b46e', '#7f8f4c', '#9ba25c'],
    fig: ['#c98a54', '#d69a62', '#ba7a48', '#cf9058', '#c2824e'],
  },
  // orange/tan ground, green figure (reverse direction, same axis)
  redGreenB: {
    bg: ['#cc9660', '#c08a54', '#d6a26c', '#b98450', '#c79058'],
    fig: ['#8fa858', '#84a04e', '#9ab062', '#7c9a48', '#8ca452'],
  },
  // violet/lavender ground, yellow-olive figure (tritan axis)
  tritan: {
    bg: ['#a98cc0', '#9f82b6', '#b496c8', '#95789e', '#a288b8'],
    fig: ['#c0b45e', '#b6aa54', '#c8bc6a', '#aca04c', '#bab058'],
  },
  // low-separation red-green pair — the deliberately hard "hidden digit" plate
  redGreenHard: {
    bg: ['#b09a5e', '#a89256', '#b8a266', '#a08a50', '#ac965a'],
    fig: ['#bc8a5c', '#b48254', '#c49264', '#ac7a4e', '#b88658'],
  },
} as const

interface PlateDef {
  id: number
  answer: string
  options: string[]
  label: string
  palette: keyof typeof PALETTES
}

const PLATES: PlateDef[] = [
  { id: 1, answer: '12', options: ['12', '17', '74', "Can't see"], label: 'Red-green plate 1', palette: 'redGreenA' },
  { id: 2, answer: '8', options: ['8', '3', '6', "Can't see"], label: 'Red-green plate 2', palette: 'redGreenB' },
  { id: 3, answer: '29', options: ['70', '29', '9', "Can't see"], label: 'Red-green plate 3', palette: 'redGreenA' },
  { id: 4, answer: '5', options: ['5', '2', '8', "Can't see"], label: 'Blue-yellow plate', palette: 'tritan' },
  { id: 5, answer: '74', options: ['21', '74', '17', "Can't see"], label: 'Red-green plate 4', palette: 'redGreenB' },
  { id: 6, answer: '7', options: ["Can't see", '7', '1', '4'], label: 'Hidden number', palette: 'redGreenHard' },
]

// Deterministic PRNG so a plate renders identically every time
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Dot { x: number; y: number; r: number; fill: string }

// Is plate-space point (x, y) inside the glyph for `answer`?
function makeGlyphTest(answer: string) {
  const digits = answer.split('')
  const cell = 13                       // plate units per font cell
  const gap = 1                         // font cells between digits
  const glyphW = (digits.length * 5 + (digits.length - 1) * gap) * cell
  const glyphH = 7 * cell
  const originX = 100 - glyphW / 2
  const originY = 100 - glyphH / 2

  return (x: number, y: number): boolean => {
    const gx = Math.floor((x - originX) / cell)
    const gy = Math.floor((y - originY) / cell)
    if (gy < 0 || gy >= 7 || gx < 0) return false
    const stride = 5 + gap
    const digitIdx = Math.floor(gx / stride)
    const col = gx % stride
    if (digitIdx >= digits.length || col >= 5) return false
    const rows = DIGIT_FONT[digits[digitIdx]]
    if (!rows) return false
    return rows[gy][col] === '#'
  }
}

function generateDots(plate: PlateDef): Dot[] {
  const rand = mulberry32(plate.id * 7919 + 17)
  const inGlyph = makeGlyphTest(plate.answer)
  const { bg, fig } = PALETTES[plate.palette]
  const dots: Dot[] = []

  // jittered grid keeps coverage even; jitter + varied radii keep it organic
  const step = 5.2
  for (let gy = 3; gy < 198; gy += step) {
    for (let gx = 3; gx < 198; gx += step) {
      const x = gx + (rand() - 0.5) * 4.4
      const y = gy + (rand() - 0.5) * 4.4
      const r = 1.9 + rand() * 1.4
      const dx = x - 100
      const dy = y - 100
      if (Math.sqrt(dx * dx + dy * dy) + r > 97) continue
      const palette = inGlyph(x, y) ? fig : bg
      dots.push({ x, y, r, fill: palette[Math.floor(rand() * palette.length)] })
    }
  }
  return dots
}

function PlateSVG({ plate }: { plate: PlateDef }) {
  const dots = useMemo(() => generateDots(plate), [plate])
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full rounded-full" role="img" aria-label={plate.label}>
      <circle cx="100" cy="100" r="98" fill="#efe8da" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.fill} />
      ))}
    </svg>
  )
}

type State = 'idle' | 'running' | 'finished'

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
          <div className="w-56 h-56 mx-auto">
            <PlateSVG plate={plate} />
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
            <div className="text-xs text-[#4a5568] mt-2 opacity-70 max-w-xs">
              This is a screening tool only — not a clinical diagnosis. Screen color settings and lighting affect results.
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

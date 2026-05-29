'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

// HSL hue values for the movable tiles (between anchor 0° and anchor 270°)
const ANCHOR_LEFT = 0    // red
const ANCHOR_RIGHT = 270 // blue-violet
const TILE_HUES = [30, 60, 90, 120, 150, 180, 210, 240] // correct order

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

function scoreArrangement(arranged: number[]): number {
  let errors = 0
  for (let i = 0; i < arranged.length - 1; i++) {
    if (arranged[i] > arranged[i + 1]) errors++
  }
  return errors
}

export default function ColorHueTest({ onClose: _onClose, onScore }: ToolProps) {
  const [tiles, setTiles] = useState<number[]>(() => shuffle(TILE_HUES))
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState(0)
  const scoreFiredRef = useRef(false)

  const handleTileClick = useCallback((idx: number) => {
    if (submitted) return
    if (selected === null) {
      setSelected(idx)
    } else if (selected === idx) {
      setSelected(null)
    } else {
      // Swap
      setTiles((prev) => {
        const next = [...prev]
        const tmp = next[idx]
        next[idx] = next[selected]
        next[selected] = tmp
        return next
      })
      setSelected(null)
    }
  }, [selected, submitted])

  const submit = useCallback(() => {
    const err = scoreArrangement(tiles)
    setErrors(err)
    setSubmitted(true)
  }, [tiles])

  const reset = useCallback(() => {
    setTiles(shuffle(TILE_HUES))
    setSelected(null)
    setSubmitted(false)
    setErrors(0)
  }, [])

  useEffect(() => {
    if (submitted && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(errors)
    }
    if (!submitted) {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted])

  const getRating = (e: number) => {
    if (e === 0) return { label: 'Perfect! 🎨', color: 'text-purple-600' }
    if (e <= 2)  return { label: 'Excellent', color: 'text-blue-600' }
    if (e <= 4)  return { label: 'Average', color: 'text-emerald-600' }
    return { label: 'Needs Practice', color: 'text-yellow-600' }
  }

  const rating = getRating(errors)

  const shareScore = () => {
    const text = `I scored ${errors} errors on the Color Hue Test on ToolsBracker! Can you do better? 👉 toolsbracker.com/color-hue-test`
    if (navigator.share) navigator.share({ title: 'My Color Hue Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      <div className="bg-[#f0f4ff] border border-[#667eea]/20 rounded-2xl px-5 py-3 text-sm text-[#4a5568]">
        Click two tiles to <strong>swap</strong> them. Arrange the colors from red (left) to blue-violet (right) in smooth hue order.
      </div>

      {/* Gradient guide */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl flex-shrink-0 border-2 border-[#667eea]/30" style={{ background: `hsl(${ANCHOR_LEFT},80%,55%)` }} title="Fixed: Red" />
        <div className="flex-1 flex gap-1.5">
          {tiles.map((hue, idx) => (
            <button
              key={idx}
              onClick={() => handleTileClick(idx)}
              className={[
                'flex-1 h-10 rounded-xl border-2 transition-all duration-150',
                submitted
                  ? hue === TILE_HUES[idx] ? 'border-emerald-400 scale-95' : 'border-red-400'
                  : selected === idx
                    ? 'border-[#667eea] scale-95 shadow-[0_0_12px_rgba(102,126,234,0.5)]'
                    : 'border-transparent hover:scale-95 hover:border-[#667eea]/50',
              ].join(' ')}
              style={{ background: `hsl(${hue},80%,55%)` }}
              aria-label={`Color tile at position ${idx + 1}`}
            />
          ))}
        </div>
        <div className="w-10 h-10 rounded-xl flex-shrink-0 border-2 border-[#667eea]/30" style={{ background: `hsl(${ANCHOR_RIGHT},80%,55%)` }} title="Fixed: Blue-violet" />
      </div>

      {selected !== null && !submitted && (
        <p className="text-center text-sm text-[#667eea] font-semibold">Tile selected — click another tile to swap</p>
      )}

      {!submitted ? (
        <button onClick={submit} className="w-full py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">
          Submit Arrangement
        </button>
      ) : (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-5">
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{errors} errors</div>
            <div className={`text-base font-bold mt-1 ${rating.color}`}>{rating.label}</div>
            <div className="text-xs text-[#4a5568] mt-1">Green border = correct position</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={reset} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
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

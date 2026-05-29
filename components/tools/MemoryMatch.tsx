'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import type { ToolProps } from '@/lib/types'

const EMOJIS = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🦁','🐯','🐨','🐸']
const PAIRS = 8

type State = 'idle' | 'running' | 'finished'
interface Card { id: number; emoji: string; flipped: boolean; matched: boolean }

function makeDeck(): Card[] {
  const pool = EMOJIS.slice(0, PAIRS)
  return [...pool, ...pool]
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5)
}

export default function MemoryMatch({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [deck, setDeck] = useState<Card[]>([])
  const [selected, setSelected] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [timerActive, setTimerActive] = useState(false)
  const scoreFiredRef = useRef(false)

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(time)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    if (!timerActive) return
    const id = setInterval(() => setTime((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [timerActive])

  const start = useCallback(() => {
    setDeck(makeDeck())
    setSelected([])
    setMoves(0)
    setTime(0)
    setTimerActive(true)
    setState('running')
  }, [])

  const handleCard = useCallback((idx: number) => {
    if (state !== 'running') return
    const card = deck[idx]
    if (card.flipped || card.matched || selected.length === 2) return

    const newDeck = deck.map((c, i) => i === idx ? { ...c, flipped: true } : c)
    const newSelected = [...selected, idx]
    setDeck(newDeck)
    setSelected(newSelected)

    if (newSelected.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = newSelected
      if (newDeck[a].emoji === newDeck[b].emoji) {
        const matchedDeck = newDeck.map((c, i) => i === a || i === b ? { ...c, matched: true } : c)
        setDeck(matchedDeck)
        setSelected([])
        if (matchedDeck.every((c) => c.matched)) {
          setTimerActive(false)
          setState('finished')
        }
      } else {
        setTimeout(() => {
          setDeck((d) => d.map((c, i) => i === a || i === b ? { ...c, flipped: false } : c))
          setSelected([])
        }, 800)
      }
    }
  }, [state, deck, selected])

  const shareScore = () => {
    const text = `I matched all cards in ${moves} moves (${time}s) on ToolsBracker! 🃏 toolsbracker.com/memory-match`
    if (navigator.share) navigator.share({ title: 'My Memory Match Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🃏</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Memory Card Match</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">Flip cards to find matching pairs. Complete the board in as few moves as possible!</p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Play</button>
        </div>
      )}

      {state === 'running' && (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-[#667eea]">Moves: {moves}</span>
            <span className="text-[#4a5568]">{time}s</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {deck.map((card, idx) => (
              <button
                key={card.id}
                onClick={() => handleCard(idx)}
                className={[
                  'h-16 rounded-xl border-2 text-2xl transition-all duration-200 flex items-center justify-center',
                  card.matched ? 'border-emerald-400 bg-emerald-50 scale-95' :
                  card.flipped ? 'border-[#667eea] bg-[#f0f4ff]' :
                  'border-[#667eea]/20 bg-[#667eea] hover:bg-[#5a6fd8]',
                ].join(' ')}
              >
                {(card.flipped || card.matched) ? card.emoji : ''}
              </button>
            ))}
          </div>
        </>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🃏</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{moves} moves</div>
            <div className="text-sm text-[#4a5568] mt-1">completed in {time}s</div>
            <div className={`text-base font-bold mt-2 ${moves <= 12 ? 'text-purple-600' : moves <= 16 ? 'text-blue-600' : 'text-emerald-600'}`}>
              {moves <= 12 ? 'Perfect Memory! 🧠' : moves <= 16 ? 'Great Job!' : 'Well Done!'}
            </div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={start} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Play Again</button>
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

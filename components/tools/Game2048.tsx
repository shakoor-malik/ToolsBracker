'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import type { ToolProps } from '@/lib/types'

type Grid = (number | null)[][]
type State = 'idle' | 'running' | 'won' | 'lost'

function emptyGrid(): Grid { return Array.from({ length: 4 }, () => Array(4).fill(null)) }
function addRandom(g: Grid): Grid {
  const empty: [number, number][] = []
  g.forEach((row, r) => row.forEach((v, c) => { if (!v) empty.push([r, c]) }))
  if (!empty.length) return g
  const [r, c] = empty[Math.floor(Math.random() * empty.length)]
  const ng = g.map((row) => [...row])
  ng[r][c] = Math.random() < 0.9 ? 2 : 4
  return ng
}

function slideRow(row: (number | null)[]): { row: (number | null)[]; score: number } {
  const vals = row.filter((v): v is number => v !== null)
  let score = 0
  const merged: number[] = []
  let i = 0
  while (i < vals.length) {
    if (i + 1 < vals.length && vals[i] === vals[i + 1]) {
      merged.push(vals[i] * 2)
      score += vals[i] * 2
      i += 2
    } else {
      merged.push(vals[i])
      i++
    }
  }
  while (merged.length < 4) merged.push(0)
  return { row: merged.map((v) => v || null), score }
}

function moveGrid(g: Grid, dir: 'U' | 'D' | 'L' | 'R'): { grid: Grid; score: number; moved: boolean } {
  let score = 0
  let moved = false
  const ng = emptyGrid()

  if (dir === 'L') {
    for (let r = 0; r < 4; r++) {
      const { row, score: s } = slideRow(g[r])
      score += s
      ng[r] = row
      if (row.some((v, c) => v !== g[r][c])) moved = true
    }
  } else if (dir === 'R') {
    for (let r = 0; r < 4; r++) {
      const { row, score: s } = slideRow([...g[r]].reverse())
      score += s
      ng[r] = [...row].reverse()
      if (ng[r].some((v, c) => v !== g[r][c])) moved = true
    }
  } else if (dir === 'U') {
    for (let c = 0; c < 4; c++) {
      const col = g.map((row) => row[c])
      const { row, score: s } = slideRow(col)
      score += s
      row.forEach((v, r) => { ng[r][c] = v; if (v !== g[r][c]) moved = true })
    }
  } else {
    for (let c = 0; c < 4; c++) {
      const col = g.map((row) => row[c]).reverse()
      const { row, score: s } = slideRow(col)
      score += s
      ;[...row].reverse().forEach((v, r) => { ng[r][c] = v; if (v !== g[r][c]) moved = true })
    }
  }
  return { grid: ng, score, moved }
}

function hasWon(g: Grid) { return g.some((row) => row.some((v) => v === 2048)) }
function hasLost(g: Grid) {
  if (g.some((row) => row.some((v) => !v))) return false
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const v = g[r][c]
    if ((r < 3 && g[r + 1][c] === v) || (c < 3 && g[r][c + 1] === v)) return false
  }
  return true
}

const TILE_COLORS: Record<number, string> = {
  2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563',
  32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61',
  512: '#edc850', 1024: '#edc53f', 2048: '#edc22e',
}
const TILE_TEXT: Record<number, string> = {
  2: '#776e65', 4: '#776e65', 8: '#f9f6f2', 16: '#f9f6f2',
  32: '#f9f6f2', 64: '#f9f6f2', 128: '#f9f6f2', 256: '#f9f6f2',
  512: '#f9f6f2', 1024: '#f9f6f2', 2048: '#f9f6f2',
}

export default function Game2048({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [grid, setGrid] = useState<Grid>(emptyGrid())
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const touchRef = useRef<{ x: number; y: number } | null>(null)
  const scoreFiredRef = useRef(false)

  const startGame = useCallback(() => {
    let g = emptyGrid()
    g = addRandom(g)
    g = addRandom(g)
    setGrid(g)
    setScore(0)
    setState('running')
  }, [])

  const applyMove = useCallback((dir: 'U' | 'D' | 'L' | 'R') => {
    setGrid((prev) => {
      const { grid: ng, score: s, moved } = moveGrid(prev, dir)
      if (!moved) return prev
      setScore((sc) => {
        const ns = sc + s
        setBestScore((b) => Math.max(b, ns))
        return ns
      })
      const withNew = addRandom(ng)
      if (hasWon(withNew)) setState('won')
      else if (hasLost(withNew)) setState('lost')
      return withNew
    })
  }, [])

  useEffect(() => {
    if ((state === 'won' || state === 'lost') && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(score)
    }
    if (state === 'running') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const map: Record<string, 'U' | 'D' | 'L' | 'R'> = {
        ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R',
        w: 'U', s: 'D', a: 'L', d: 'R',
      }
      const d = map[e.key]
      if (d) { e.preventDefault(); applyMove(d) }
    }
    if (state === 'running') window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [state, applyMove])

  const shareScore = () => {
    const text = `I scored ${score} on 2048 at ToolsBracker! 🎮 Can you reach 2048? 👉 toolsbracker.com/2048`
    if (navigator.share) navigator.share({ title: 'My 2048 Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none items-center">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎮</span>
          <p className="font-bold text-lg text-[#1a1a2e]">2048</p>
          <p className="text-sm text-[#4a5568] text-center max-w-xs px-4">Combine tiles to reach 2048! Use arrow keys or swipe to move all tiles at once.</p>
          <button onClick={startGame} className="rd-btn-xl mt-1 bg-[#667eea] text-white hover:bg-[#5a6fd8] transition-colors">Play</button>
        </div>
      )}

      {state !== 'idle' && (
        <>
          <div className="flex items-center justify-between w-full text-sm">
            <div className="flex gap-4">
              <div className="bg-[#bbada0] rounded-lg px-3 py-1 text-center">
                <div className="text-xs text-[#eee4da]">SCORE</div>
                <div className="font-extrabold text-white">{score}</div>
              </div>
              <div className="bg-[#bbada0] rounded-lg px-3 py-1 text-center">
                <div className="text-xs text-[#eee4da]">BEST</div>
                <div className="font-extrabold text-white">{bestScore}</div>
              </div>
            </div>
            <button onClick={startGame} className="px-4 py-1.5 rounded-lg bg-[#8f7a66] text-white text-xs font-bold hover:bg-[#7a6353] transition-colors">New Game</button>
          </div>

          <div
            className="bg-[#bbada0] rounded-xl p-2 relative"
            onTouchStart={(e) => { touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
            onTouchEnd={(e) => {
              if (!touchRef.current || state !== 'running') return
              const dx = e.changedTouches[0].clientX - touchRef.current.x
              const dy = e.changedTouches[0].clientY - touchRef.current.y
              touchRef.current = null
              if (Math.abs(dx) > Math.abs(dy)) applyMove(dx > 0 ? 'R' : 'L')
              else applyMove(dy > 0 ? 'D' : 'U')
            }}
          >
            <div className="grid grid-cols-4 gap-2">
              {grid.map((row, r) => row.map((val, c) => (
                <div
                  key={`${r}-${c}`}
                  className="w-16 h-16 rounded-md flex items-center justify-center font-extrabold text-lg transition-all"
                  style={{
                    background: val ? (TILE_COLORS[val] || '#3c3a32') : '#cdc1b4',
                    color: val ? (TILE_TEXT[val] || '#f9f6f2') : 'transparent',
                    fontSize: val && val >= 1000 ? '0.9rem' : '1.25rem',
                  }}
                >{val || ''}</div>
              )))}
            </div>
            {(state === 'won' || state === 'lost') && (
              <div className="absolute inset-0 bg-black/60 rounded-xl flex flex-col items-center justify-center gap-3">
                <div className="text-white text-2xl font-extrabold">{state === 'won' ? '🎉 You Win!' : 'Game Over!'}</div>
                <div className="rd-result-number text-white">{score}<span className="text-xl font-semibold ml-2">pts</span></div>
                <div className="flex gap-2">
                  <button onClick={startGame} className="px-5 py-2 rounded-lg bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8]">Play Again</button>
                  <button onClick={shareScore} className="px-5 py-2 rounded-lg bg-white text-[#667eea] font-bold hover:bg-gray-100">Share</button>
                </div>
              </div>
            )}
          </div>

          {state !== 'won' && state !== 'lost' && (
            <p className="text-xs text-[#4a5568] text-center">Arrow keys or swipe to move · Combine tiles to reach 2048</p>
          )}
        </>
      )}
    </div>
  )
}

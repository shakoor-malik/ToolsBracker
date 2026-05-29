'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import type { ToolProps } from '@/lib/types'

const COLS = 20
const ROWS = 20
const CELL = 18
type Dir = 'U' | 'D' | 'L' | 'R'
type Pt = { x: number; y: number }
type State = 'idle' | 'running' | 'dead'

function rnd(max: number) { return Math.floor(Math.random() * max) }
function newFood(snake: Pt[]): Pt {
  let food: Pt
  do { food = { x: rnd(COLS), y: rnd(ROWS) } }
  while (snake.some((s) => s.x === food.x && s.y === food.y))
  return food
}

export default function SnakeGame({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [snake, setSnake] = useState<Pt[]>([{ x: 10, y: 10 }])
  const [food, setFood] = useState<Pt>({ x: 5, y: 5 })
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const dirRef = useRef<Dir>('R')
  const nextDirRef = useRef<Dir>('R')
  const stateRef = useRef<State>('idle')
  const snakeRef = useRef<Pt[]>([{ x: 10, y: 10 }])
  const foodRef = useRef<Pt>({ x: 5, y: 5 })
  const scoreRef = useRef(0)
  const loopRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const scoreFiredRef = useRef(false)

  const stopLoop = useCallback(() => {
    if (loopRef.current) clearInterval(loopRef.current)
    loopRef.current = null
  }, [])

  const startGame = useCallback(() => {
    const initSnake = [{ x: 10, y: 10 }]
    const initFood = newFood(initSnake)
    snakeRef.current = initSnake
    foodRef.current = initFood
    scoreRef.current = 0
    dirRef.current = 'R'
    nextDirRef.current = 'R'
    setSnake(initSnake)
    setFood(initFood)
    setScore(0)
    stateRef.current = 'running'
    setState('running')

    stopLoop()
    loopRef.current = setInterval(() => {
      if (stateRef.current !== 'running') return
      dirRef.current = nextDirRef.current
      const head = snakeRef.current[0]
      const dir = dirRef.current
      const next: Pt = {
        x: (head.x + (dir === 'R' ? 1 : dir === 'L' ? -1 : 0) + COLS) % COLS,
        y: (head.y + (dir === 'D' ? 1 : dir === 'U' ? -1 : 0) + ROWS) % ROWS,
      }
      // Self collision
      if (snakeRef.current.some((s) => s.x === next.x && s.y === next.y)) {
        stateRef.current = 'dead'
        setState('dead')
        setBestScore((b) => Math.max(b, scoreRef.current))
        stopLoop()
        return
      }
      const ate = next.x === foodRef.current.x && next.y === foodRef.current.y
      const newSnake = [next, ...snakeRef.current.slice(0, ate ? undefined : -1)]
      snakeRef.current = newSnake
      setSnake([...newSnake])
      if (ate) {
        const newFood = { x: rnd(COLS), y: rnd(ROWS) }
        foodRef.current = newFood
        setFood(newFood)
        scoreRef.current += 10
        setScore(scoreRef.current)
      }
    }, 120)
  }, [stopLoop])

  useEffect(() => {
    if (state === 'dead' && !scoreFiredRef.current) {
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
      if (stateRef.current !== 'running') return
      const map: Record<string, Dir> = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R', w: 'U', s: 'D', a: 'L', d: 'R' }
      const d = map[e.key]
      if (!d) return
      e.preventDefault()
      const opp: Record<Dir, Dir> = { U: 'D', D: 'U', L: 'R', R: 'L' }
      if (d !== opp[dirRef.current]) nextDirRef.current = d
    }
    window.addEventListener('keydown', handler)
    return () => { window.removeEventListener('keydown', handler); stopLoop() }
  }, [stopLoop])

  const touchStartRef = useRef({ x: 0, y: 0 })

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }, [])

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (stateRef.current !== 'running') return
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y
    const opp: Record<Dir, Dir> = { U: 'D', D: 'U', L: 'R', R: 'L' }
    let d: Dir
    if (Math.abs(dx) > Math.abs(dy)) d = dx > 0 ? 'R' : 'L'
    else d = dy > 0 ? 'D' : 'U'
    if (d !== opp[dirRef.current]) nextDirRef.current = d
  }, [])

  const shareScore = () => {
    const text = `I scored ${score} on Snake at ToolsBracker! 🐍 Can you beat me? 👉 toolsbracker.com/snake-game`
    if (navigator.share) navigator.share({ title: 'My Snake Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none items-center">
      {state === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🐍</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Snake Game</p>
          <p className="text-sm text-[#4a5568] text-center max-w-xs px-4">Use arrow keys or WASD to control the snake. Eat food, don't hit yourself!</p>
          <button onClick={startGame} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Play</button>
        </div>
      )}

      {(state === 'running' || state === 'dead') && (
        <>
          <div className="flex items-center justify-between w-full text-sm">
            <span className="font-bold text-[#667eea]">Score: {score}</span>
            <span className="text-[#4a5568]">Best: {bestScore}</span>
          </div>

          <div
            className="relative bg-[#0f0f1a] rounded-xl overflow-hidden border border-[#2a2a4a]"
            style={{ width: COLS * CELL, height: ROWS * CELL }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Food */}
            <div
              className="absolute rounded-full bg-red-400 shadow-[0_0_6px_rgba(252,129,129,0.8)]"
              style={{ left: food.x * CELL + 2, top: food.y * CELL + 2, width: CELL - 4, height: CELL - 4 }}
            />
            {/* Snake */}
            {snake.map((s, i) => (
              <div
                key={i}
                className={`absolute rounded-sm ${i === 0 ? 'bg-[#667eea]' : 'bg-[#764ba2]'}`}
                style={{ left: s.x * CELL + 1, top: s.y * CELL + 1, width: CELL - 2, height: CELL - 2 }}
              />
            ))}
            {state === 'dead' && (
              <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-3">
                <div className="text-white text-xl font-extrabold">Game Over!</div>
                <div className="text-white text-3xl font-extrabold">{score}</div>
                <button onClick={startGame} className="px-6 py-2 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8]">Play Again</button>
              </div>
            )}
          </div>

          {/* D-pad for mobile */}
          <div className="grid grid-cols-3 gap-1 mt-1">
            {[
              [null, { label: '▲', dir: 'U' as Dir }, null],
              [{ label: '◀', dir: 'L' as Dir }, null, { label: '▶', dir: 'R' as Dir }],
              [null, { label: '▼', dir: 'D' as Dir }, null],
            ].map((row, ri) => (
              row.map((cell, ci) => (
                <div key={`${ri}-${ci}`} className="w-10 h-10 flex items-center justify-center">
                  {cell ? (
                    <button
                      className="w-10 h-10 rounded-lg bg-[#667eea]/20 text-[#667eea] font-bold hover:bg-[#667eea]/40 active:scale-95 transition-all"
                      onPointerDown={() => {
                        if (stateRef.current !== 'running') return
                        const opp: Record<Dir, Dir> = { U: 'D', D: 'U', L: 'R', R: 'L' }
                        if (cell.dir !== opp[dirRef.current]) nextDirRef.current = cell.dir
                      }}
                    >{cell.label}</button>
                  ) : null}
                </div>
              ))
            ))}
          </div>

          {state === 'dead' && (
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              Share Score
            </button>
          )}
        </>
      )}
    </div>
  )
}

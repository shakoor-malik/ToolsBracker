'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type GameState = 'idle' | 'running' | 'dead'
interface Peg { angle: number }

export default function CoreBall({ onClose: _onClose, onScore }: ToolProps) {
  const [uiState, setUiState] = useState<GameState>('idle')
  const [score, setScore] = useState(0)
  const [, setBestScore] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gsRef = useRef<GameState>('idle')
  const pegsRef = useRef<Peg[]>([])
  const ringAngleRef = useRef(0)
  const ballYRef = useRef<number | null>(null)
  const prevBallYRef = useRef<number | null>(null)
  const scoreRef = useRef(0)
  const bestScoreRef = useRef(0)
  const speedRef = useRef(0.015)
  const rafRef = useRef<number | null>(null)
  const scoreFiredRef = useRef(false)
  // Holds the latest gameLoop so the loop can reschedule itself without
  // referencing its own const before it is declared.
  const gameLoopRef = useRef<() => void>(() => {})

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const geo = { W: canvas.width, H: canvas.height, cx: canvas.width / 2, cy: canvas.height * 0.42, R: Math.min(canvas.width, canvas.height) * 0.30, launchY: canvas.height - 22 }
    const { W, H, cx, cy, R, launchY } = geo

    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#0f0f1a'
    ctx.fillRect(0, 0, W, H)

    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.strokeStyle = '#2a2a4a'
    ctx.lineWidth = 4
    ctx.stroke()

    for (const peg of pegsRef.current) {
      const a = peg.angle + ringAngleRef.current
      const px = cx + R * Math.cos(a), py = cy + R * Math.sin(a)
      ctx.beginPath()
      ctx.arc(px, py, 9, 0, Math.PI * 2)
      ctx.fillStyle = '#667eea'
      ctx.fill()
      ctx.strokeStyle = '#a78bfa'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }

    ctx.beginPath()
    ctx.arc(cx, launchY, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#fc8181'
    ctx.fill()

    if (ballYRef.current !== null) {
      ctx.beginPath()
      ctx.arc(cx, ballYRef.current, 9, 0, Math.PI * 2)
      ctx.fillStyle = '#fc8181'
      ctx.shadowBlur = 12
      ctx.shadowColor = '#fc8181'
      ctx.fill()
      ctx.shadowBlur = 0
    }

    ctx.fillStyle = '#4a5568'
    ctx.font = 'bold 13px sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(`Score: ${scoreRef.current}`, 12, 20)
    ctx.textAlign = 'right'
    ctx.fillText(`Best: ${bestScoreRef.current}`, W - 12, 20)
  }, [])

  const gameLoop = useCallback(() => {
    if (gsRef.current !== 'running') return
    const canvas = canvasRef.current
    if (!canvas) return
    const cy = canvas.height * 0.42
    const R = Math.min(canvas.width, canvas.height) * 0.30

    ringAngleRef.current += speedRef.current

    if (ballYRef.current !== null) {
      const prev = prevBallYRef.current ?? ballYRef.current
      prevBallYRef.current = ballYRef.current
      ballYRef.current -= 5
      const ringTopY = cy - R

      if (prev >= ringTopY && ballYRef.current <= ringTopY) {
        const HIT_ANGLE = -Math.PI / 2
        const THRESHOLD = 0.28
        let hit = false
        for (const peg of pegsRef.current) {
          let diff = ((HIT_ANGLE - (peg.angle + ringAngleRef.current)) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
          if (diff > Math.PI) diff = Math.PI * 2 - diff
          if (diff < THRESHOLD) { hit = true; break }
        }
        if (hit) {
          gsRef.current = 'dead'
          setUiState('dead')
          const nb = Math.max(bestScoreRef.current, scoreRef.current)
          bestScoreRef.current = nb
          setBestScore(nb)
        } else {
          pegsRef.current = [...pegsRef.current, { angle: HIT_ANGLE - ringAngleRef.current }]
          scoreRef.current += 1
          setScore(scoreRef.current)
          speedRef.current = Math.min(0.05, speedRef.current + 0.0008)
        }
        ballYRef.current = null
        prevBallYRef.current = null
      } else if (ballYRef.current < 0) {
        ballYRef.current = null
        prevBallYRef.current = null
      }
    }

    drawFrame()
    if (gsRef.current === 'running') rafRef.current = requestAnimationFrame(() => gameLoopRef.current())
  }, [drawFrame])

  // Keep the ref pointing at the current gameLoop for the self-reschedule above.
  useEffect(() => { gameLoopRef.current = gameLoop }, [gameLoop])

  const shoot = useCallback(() => {
    if (gsRef.current !== 'running' || ballYRef.current !== null) return
    const canvas = canvasRef.current
    if (!canvas) return
    const launchY = canvas.height - 22
    ballYRef.current = launchY
    prevBallYRef.current = launchY
  }, [])

  const startGame = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    pegsRef.current = [{ angle: 0 }, { angle: (Math.PI * 2) / 3 }, { angle: (Math.PI * 4) / 3 }]
    ringAngleRef.current = 0
    ballYRef.current = null
    prevBallYRef.current = null
    scoreRef.current = 0
    speedRef.current = 0.015
    setScore(0)
    gsRef.current = 'running'
    setUiState('running')
  }, [])

  useEffect(() => {
    if (uiState === 'running' && gsRef.current === 'running') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(gameLoop)
    }
  }, [uiState, gameLoop])

  useEffect(() => {
    if (uiState === 'dead' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(score)
    }
    if (uiState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uiState])

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  const shareScore = () => {
    const text = `I scored ${score} on Core Ball at ToolsBracker! 🎱 Can you beat me? 👉 toolsbracker.com/coreball`
    if (navigator.share) navigator.share({ title: 'My Core Ball Score', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none items-center">
      {uiState === 'idle' && (
        <div className="w-full min-h-[200px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎱</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Core Ball</p>
          <p className="text-sm text-[#4a5568] text-center max-w-xs px-4">Click to shoot balls into the rotating ring. Don&apos;t hit an existing ball!</p>
          <button onClick={startGame} className="rd-btn-xl mt-1 bg-[#667eea] text-white hover:bg-[#5a6fd8] transition-colors">Play</button>
        </div>
      )}

      {uiState !== 'idle' && (
        <canvas
          ref={canvasRef}
          width={380}
          height={340}
          onClick={shoot}
          onTouchEnd={(e) => { e.preventDefault(); shoot() }}
          className="rounded-2xl cursor-pointer border border-[#2a2a4a]"
          style={{ touchAction: 'none', maxWidth: '100%' }}
        />
      )}

      {uiState === 'dead' && (
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="rd-result-number text-[#1a1a2e]"><span className="text-xl font-semibold text-[#4a5568] mr-2">Score:</span>{score}</div>
          <div className="flex gap-3">
            <button onClick={startGame} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Play Again</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              Share
            </button>
          </div>
        </div>
      )}

      {uiState === 'running' && (
        <p className="text-xs text-[#4a5568]">Click or tap to shoot a ball into the gap</p>
      )}
    </div>
  )
}

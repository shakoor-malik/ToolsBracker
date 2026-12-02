'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'
import { aimStrings, type AimStrings } from '@/lib/tool-i18n'

type GameState = 'idle' | 'running' | 'finished'

const DURATION = 30
const TARGET_RADIUS = 28

function getRating(acc: number, t: AimStrings) {
  if (acc >= 90) return { label: t.ratings.pro, color: 'text-purple-600' }
  if (acc >= 75) return { label: t.ratings.sharp, color: 'text-blue-600' }
  if (acc >= 60) return { label: t.ratings.average, color: 'text-emerald-600' }
  if (acc >= 40) return { label: t.ratings.needsWork, color: 'text-yellow-600' }
  return { label: t.ratings.practice, color: 'text-[#4a5568]' }
}

interface Target { x: number; y: number; id: number }

function newTarget(w: number, h: number, id: number): Target {
  const pad = TARGET_RADIUS + 8
  return {
    x: pad + Math.random() * (w - pad * 2),
    y: pad + Math.random() * (h - pad * 2),
    id,
  }
}

export default function AimTrainer({ onClose: _onClose, onScore, lang = 'en' }: ToolProps) {
  const t = aimStrings(lang)
  const [gameState, setGameState] = useState<GameState>('idle')
  const [target, setTarget] = useState<Target | null>(null)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const areaRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const gameStateRef = useRef<GameState>('idle')
  const scoreFiredRef = useRef(false)

  const spawnTarget = useCallback(() => {
    const el = areaRef.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    idRef.current += 1
    setTarget(newTarget(width, height, idRef.current))
  }, [])

  const start = useCallback(() => {
    setGameState('running')
    gameStateRef.current = 'running'
    setHits(0)
    setMisses(0)
    setTimeLeft(DURATION)
    spawnTarget()
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setGameState('finished')
          gameStateRef.current = 'finished'
          setTarget(null)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [spawnTarget])

  const tryAgain = useCallback(() => {
    clearInterval(timerRef.current!)
    setGameState('idle')
    gameStateRef.current = 'idle'
    setTarget(null)
    setHits(0)
    setMisses(0)
    setTimeLeft(DURATION)
  }, [])

  const handleAreaClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (gameStateRef.current === 'idle') { start(); return }
    if (gameStateRef.current !== 'running') return
    // Check if click was on the target
    const t = target
    if (!t) return
    const rect = areaRef.current!.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const dist = Math.sqrt((x - t.x) ** 2 + (y - t.y) ** 2)
    if (dist <= TARGET_RADIUS) {
      setHits((h) => h + 1)
      spawnTarget()
    } else {
      setMisses((m) => m + 1)
    }
  }, [target, start, spawnTarget])

  useEffect(() => {
    if (gameState === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      const total = hits + misses
      const acc = total > 0 ? Math.round((hits / total) * 100) : 0
      onScore?.(acc, DURATION * 1000)
    }
    if (gameState === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState])

  useEffect(() => () => clearInterval(timerRef.current!), [])

  const total = hits + misses
  const accuracy = total > 0 ? Math.round((hits / total) * 100) : 0
  const rating = getRating(accuracy, t)

  const shareScore = () => {
    const text = t.shareText(hits, accuracy)
    if (navigator.share) navigator.share({ title: t.shareTitle, text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-4 select-none">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: t.hits, value: hits },
          { label: t.misses, value: misses },
          { label: t.accuracy, value: `${gameState === 'idle' ? 0 : accuracy}%` },
          { label: t.time, value: `${timeLeft}s` },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#4a5568] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all duration-1000"
          style={{ width: gameState === 'idle' ? '100%' : `${(timeLeft / DURATION) * 100}%` }} />
      </div>

      {/* Play area */}
      {gameState !== 'finished' && (
        <div
          ref={areaRef}
          onClick={handleAreaClick}
          className={[
            'relative w-full rounded-2xl overflow-hidden cursor-crosshair transition-all',
            gameState === 'idle'
              ? 'min-h-[200px] border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex items-center justify-center'
              : 'min-h-[240px] bg-[#0f0f1a] border border-[#2a2a4a]',
          ].join(' ')}
        >
          {gameState === 'idle' && (
            <div className="flex flex-col items-center gap-2 text-[#667eea]">
              <span className="text-4xl">🎯</span>
              <span className="font-bold text-lg">{t.startCta}</span>
              <span className="text-sm">{t.startHint}</span>
            </div>
          )}
          {gameState === 'running' && target && (
            <div
              className="absolute flex items-center justify-center rounded-full bg-[#667eea] shadow-[0_0_20px_rgba(102,126,234,0.8)] transition-none"
              style={{
                width: TARGET_RADIUS * 2,
                height: TARGET_RADIUS * 2,
                left: target.x - TARGET_RADIUS,
                top: target.y - TARGET_RADIUS,
              }}
            >
              <div className="w-3 h-3 rounded-full bg-white opacity-80" />
            </div>
          )}
        </div>
      )}

      {/* Result */}
      {gameState === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎯</span>
          <div className="text-center flex flex-col items-center">
            <div className="rd-result-number text-[#1a1a2e]">
              {accuracy}<span className="text-2xl font-semibold text-[#4a5568]">%</span>
            </div>
            <div className={`rd-tier-badge mt-3 bg-[#f0f4ff] ${rating.color}`}>{rating.label}</div>
            <div className="text-sm text-[#4a5568] mt-2">{t.hitsMissesIn(hits, misses, DURATION)}</div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={tryAgain} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">{t.tryAgain}</button>
            <button onClick={shareScore} className="px-6 py-2.5 rounded-xl bg-white border border-emerald-400 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
              {t.shareScore}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

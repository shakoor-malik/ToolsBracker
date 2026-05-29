'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type Step = { label: string; description: string; pan: number; freq: number }
const STEPS: Step[] = [
  { label: 'Left Channel', description: 'You should hear sound in your LEFT ear only.', pan: -1, freq: 440 },
  { label: 'Right Channel', description: 'You should hear sound in your RIGHT ear only.', pan: 1, freq: 440 },
  { label: 'Center / Both', description: 'You should hear sound equally in BOTH ears.', pan: 0, freq: 440 },
  { label: 'Bass Test', description: 'Low frequency (80Hz) — you should feel/hear bass in both ears.', pan: 0, freq: 80 },
  { label: 'High Frequency', description: 'High frequency (8000Hz) — clarity test for both ears.', pan: 0, freq: 8000 },
]

type State = 'idle' | 'running' | 'finished'

export default function HeadphoneTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [stepIdx, setStepIdx] = useState(0)
  const [results, setResults] = useState<Record<number, boolean>>({})
  const [playing, setPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const oscRef = useRef<OscillatorNode | null>(null)
  const scoreFiredRef = useRef(false)

  const stopTone = useCallback(() => {
    oscRef.current?.stop()
    oscRef.current?.disconnect()
    oscRef.current = null
    setPlaying(false)
  }, [])

  const playTone = useCallback((step: Step) => {
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext()
    const ctx = audioCtxRef.current
    if (oscRef.current) { oscRef.current.stop(); oscRef.current.disconnect() }
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const panner = ctx.createStereoPanner()
    osc.type = step.freq < 200 ? 'sine' : 'sine'
    osc.frequency.value = step.freq
    gain.gain.value = 0.2
    panner.pan.value = step.pan
    osc.connect(gain)
    gain.connect(panner)
    panner.connect(ctx.destination)
    osc.start()
    oscRef.current = osc
    setPlaying(true)
    setTimeout(() => stopTone(), 3000)
  }, [stopTone])

  const start = useCallback(() => {
    setStepIdx(0)
    setResults({})
    setState('running')
  }, [])

  const handleResult = useCallback((passed: boolean) => {
    stopTone()
    setResults((prev) => ({ ...prev, [stepIdx]: passed }))
    const next = stepIdx + 1
    if (next >= STEPS.length) setState('finished')
    else setStepIdx(next)
  }, [stepIdx, stopTone])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(Object.values(results).filter(Boolean).length)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const step = STEPS[stepIdx]
  const passCount = Object.values(results).filter(Boolean).length
  const total = STEPS.length

  const shareScore = () => {
    const text = `I passed ${passCount}/${total} headphone checks on ToolsBracker's Headphone Test! 👉 toolsbracker.com/headphone-test`
    if (navigator.share) navigator.share({ title: 'My Headphone Test Result', text })
    else navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎧</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Headphone Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">
            Test your headphones — left/right channel balance, bass, and high-frequency response. <strong>Put your headphones on first.</strong>
          </p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start Test</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#4a5568] font-semibold">Test {stepIdx + 1} of {STEPS.length}</span>
            <div className="flex gap-1">{STEPS.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < stepIdx ? (results[i] ? 'bg-emerald-400' : 'bg-red-400') : i === stepIdx ? 'bg-[#764ba2]' : 'bg-[#e2e8f0]'}`} />
            ))}</div>
          </div>

          <div className="bg-[#0f0f1a] rounded-2xl p-6 flex flex-col items-center gap-4">
            <div className="text-lg font-bold text-white">{step.label}</div>
            <p className="text-sm text-[#a0aec0] text-center">{step.description}</p>
            {/* Channel indicator */}
            <div className="flex gap-4 items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step.pan <= 0 && playing ? 'bg-[#667eea] text-white' : 'bg-[#2a2a4a] text-[#4a5568]'}`}>L</div>
              <div className="w-2 h-2 rounded-full bg-[#4a5568]" />
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step.pan >= 0 && playing ? 'bg-[#667eea] text-white' : 'bg-[#2a2a4a] text-[#4a5568]'}`}>R</div>
            </div>
            <button
              onClick={() => playing ? stopTone() : playTone(step)}
              className={`px-8 py-3 rounded-xl font-bold text-white transition-colors ${playing ? 'bg-red-500 hover:bg-red-600' : 'bg-[#667eea] hover:bg-[#5a6fd8]'}`}
            >
              {playing ? '⏹ Stop' : '▶ Play'}
            </button>
          </div>

          <p className="text-center text-sm text-[#4a5568] font-semibold">Did you hear it correctly?</p>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleResult(true)} className="py-3 rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition-colors">✓ Yes, correct</button>
            <button onClick={() => handleResult(false)} className="py-3 rounded-xl border-2 border-red-300 bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors">✗ No / Wrong</button>
          </div>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎧</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{passCount}/{total}</div>
            <div className="text-sm text-[#4a5568] mt-1">checks passed</div>
            <div className="text-base font-semibold mt-2 text-[#667eea]">
              {passCount === total ? 'All checks passed — great headphones!' : passCount >= 3 ? 'Mostly good — minor issues found.' : 'Possible headphone problem detected.'}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-1.5 w-full max-w-xs">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-[#4a5568]">{s.label}</span>
                <span className={results[i] ? 'text-emerald-600 font-bold' : 'text-red-500 font-bold'}>{results[i] ? '✓' : '✗'}</span>
              </div>
            ))}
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

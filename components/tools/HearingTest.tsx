'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

const FREQUENCIES = [8000, 10000, 12000, 14000, 16000, 18000, 20000]
// Typical hearing age cutoffs
function getHearingAge(maxFreq: number): string {
  if (maxFreq >= 20000) return '~10–15 years'
  if (maxFreq >= 18000) return '~15–20 years'
  if (maxFreq >= 16000) return '~20–30 years'
  if (maxFreq >= 14000) return '~30–40 years'
  if (maxFreq >= 12000) return '~40–50 years'
  if (maxFreq >= 10000) return '~50–60 years'
  return '60+ years'
}

type State = 'idle' | 'running' | 'finished'

export default function HearingTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [freqIdx, setFreqIdx] = useState(0)
  const [maxHeard, setMaxHeard] = useState(0)
  const [playing, setPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const oscRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const scoreFiredRef = useRef(false)

  const stopTone = useCallback(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.01)
    }
    setTimeout(() => {
      oscRef.current?.stop()
      oscRef.current?.disconnect()
      oscRef.current = null
    }, 50)
    setPlaying(false)
  }, [])

  const playTone = useCallback((freq: number) => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext()
    }
    const ctx = audioCtxRef.current
    if (oscRef.current) { oscRef.current.stop(); oscRef.current.disconnect() }
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.value = 0
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    gain.gain.setTargetAtTime(0.15, ctx.currentTime, 0.05)
    oscRef.current = osc
    gainRef.current = gain
    setPlaying(true)
    // Auto-stop after 3s
    setTimeout(() => { stopTone() }, 3000)
  }, [stopTone])

  const start = useCallback(() => {
    setFreqIdx(0)
    setMaxHeard(0)
    setState('running')
  }, [])

  const handleHear = useCallback((canHear: boolean) => {
    stopTone()
    const freq = FREQUENCIES[freqIdx]
    if (canHear) setMaxHeard(freq)
    const next = freqIdx + 1
    if (next >= FREQUENCIES.length || !canHear) {
      setState('finished')
    } else {
      setFreqIdx(next)
    }
  }, [freqIdx, stopTone])

  useEffect(() => {
    if (state === 'finished' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(maxHeard)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const shareScore = () => {
    const freq = maxHeard || FREQUENCIES[freqIdx - 1] || FREQUENCIES[0]
    const text = `My hearing age is ${getHearingAge(freq)} — I can hear up to ${freq}Hz on the Hearing Test at toolsbracker.com/hearing-test`
    if (navigator.share) navigator.share({ title: 'My Hearing Test Result', text })
    else navigator.clipboard.writeText(text)
  }

  const currentFreq = FREQUENCIES[freqIdx]

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎧</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Hearing Age Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">
            We'll play tones from 8kHz to 20kHz. <strong>Use headphones for best results.</strong> Press play and tell us if you can hear it.
          </p>
          <button onClick={start} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start Test</button>
        </div>
      )}

      {state === 'running' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#4a5568] font-semibold">Frequency {freqIdx + 1} of {FREQUENCIES.length}</span>
            <div className="flex gap-1">{FREQUENCIES.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < freqIdx ? 'bg-[#667eea]' : i === freqIdx ? 'bg-[#764ba2]' : 'bg-[#e2e8f0]'}`} />
            ))}</div>
          </div>

          <div className="bg-[#0f0f1a] rounded-2xl p-8 flex flex-col items-center gap-5">
            <div className="text-3xl font-extrabold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {currentFreq.toLocaleString()} Hz
            </div>
            {/* Waveform visual */}
            <div className={`flex gap-1 items-center h-12 transition-opacity duration-300 ${playing ? 'opacity-100' : 'opacity-30'}`}>
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-full bg-[#667eea]"
                  style={{
                    height: playing ? `${16 + Math.sin(i * 0.8) * 12 + 8}px` : '4px',
                    transition: 'height 0.3s ease',
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            <button
              onClick={() => playing ? stopTone() : playTone(currentFreq)}
              className={`px-8 py-3 rounded-xl font-bold text-white transition-colors ${playing ? 'bg-red-500 hover:bg-red-600' : 'bg-[#667eea] hover:bg-[#5a6fd8]'}`}
            >
              {playing ? '⏹ Stop' : '▶ Play Tone'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleHear(true)}
              className="py-3 rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition-colors"
            >
              ✓ I Can Hear It
            </button>
            <button
              onClick={() => handleHear(false)}
              className="py-3 rounded-xl border-2 border-red-300 bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors"
            >
              ✗ Can't Hear It
            </button>
          </div>
          <p className="text-center text-xs text-[#4a5568]">Play the tone, then select whether you can hear it.</p>
        </div>
      )}

      {state === 'finished' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎧</span>
          <div className="text-center">
            <div className="text-sm text-[#4a5568] mb-1">Highest frequency heard</div>
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {maxHeard > 0 ? `${maxHeard.toLocaleString()} Hz` : 'Below 8kHz'}
            </div>
            <div className="text-base font-semibold text-[#667eea] mt-2">Hearing Age: {getHearingAge(maxHeard)}</div>
            <div className="text-xs text-[#4a5568] mt-2 max-w-xs">This is a screening tool only. Results depend on device speakers/headphones and environment.</div>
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

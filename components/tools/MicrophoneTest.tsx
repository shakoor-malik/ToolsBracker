'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

type State = 'idle' | 'testing' | 'done' | 'error'

export default function MicrophoneTest({ onClose: _onClose, onScore }: ToolProps) {
  const [state, setState] = useState<State>('idle')
  const [volume, setVolume] = useState(0)
  const [peakVolume, setPeakVolume] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')
  const streamRef = useRef<MediaStream | null>(null)
  const animRef = useRef<number | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const scoreFiredRef = useRef(false)

  const stopTest = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    analyserRef.current = null
    setVolume(0)
    setState('done')
  }, [])

  const startTest = useCallback(async () => {
    try {
      setState('testing')
      setVolume(0)
      setPeakVolume(0)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      streamRef.current = stream
      const ctx = new AudioContext()
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      analyserRef.current = analyser
      const data = new Uint8Array(analyser.frequencyBinCount)

      const tick = () => {
        analyser.getByteFrequencyData(data)
        const avg = data.reduce((a, b) => a + b, 0) / data.length
        const level = Math.min(100, (avg / 128) * 100 * 2.5)
        setVolume(level)
        setPeakVolume((p) => Math.max(p, level))
        animRef.current = requestAnimationFrame(tick)
      }
      animRef.current = requestAnimationFrame(tick)
    } catch {
      setErrorMsg('Microphone access denied. Please allow microphone permissions and try again.')
      setState('error')
    }
  }, [])

  useEffect(() => {
    if (state === 'done' && !scoreFiredRef.current) {
      scoreFiredRef.current = true
      onScore?.(peakVolume)
    }
    if (state === 'idle') {
      scoreFiredRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => () => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
  }, [])

  const shareScore = () => {
    const text = `My mic peak volume was ${Math.round(peakVolume)}% on ToolsBracker's Microphone Test! 👉 toolsbracker.com/microphone-test`
    if (navigator.share) navigator.share({ title: 'My Microphone Test', text })
    else navigator.clipboard.writeText(text)
  }

  const bars = 20

  return (
    <div className="flex flex-col gap-5 select-none">
      {state === 'idle' && (
        <div className="w-full min-h-[220px] rounded-2xl border-2 border-dashed border-[#667eea]/40 bg-[#f0f4ff] flex flex-col items-center justify-center gap-3">
          <span className="text-4xl">🎤</span>
          <p className="font-bold text-lg text-[#1a1a2e]">Microphone Test</p>
          <p className="text-sm text-[#4a5568] text-center max-w-sm px-4">
            Test if your microphone is working. We'll visualize your input level in real time. Your audio is not recorded or sent anywhere.
          </p>
          <button onClick={startTest} className="mt-1 px-8 py-3 rounded-xl bg-[#667eea] text-white font-bold hover:bg-[#5a6fd8] transition-colors">Start Test</button>
        </div>
      )}

      {state === 'error' && (
        <div className="w-full rounded-2xl border-2 border-red-300 bg-red-50 flex flex-col items-center justify-center gap-3 p-6">
          <span className="text-3xl">🚫</span>
          <p className="font-semibold text-red-700 text-center">{errorMsg}</p>
          <button onClick={() => setState('idle')} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
        </div>
      )}

      {state === 'testing' && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#0f0f1a] rounded-2xl p-6 flex flex-col items-center gap-5">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${volume > 2 ? 'bg-red-400 animate-pulse' : 'bg-[#4a5568]'}`} />
              <span className="text-white font-semibold">Live Input</span>
            </div>
            {/* Volume bars */}
            <div className="flex gap-1 items-end h-16 w-full justify-center">
              {Array.from({ length: bars }, (_, i) => {
                const threshold = (i / bars) * 100
                const active = volume > threshold
                const color = i < bars * 0.6 ? '#667eea' : i < bars * 0.85 ? '#f6ad55' : '#fc8181'
                return (
                  <div
                    key={i}
                    className="w-3 rounded-t-sm transition-all duration-75"
                    style={{
                      height: active ? `${24 + (i / bars) * 40}px` : '4px',
                      background: active ? color : '#2a2a4a',
                    }}
                  />
                )
              })}
            </div>
            <div className="text-2xl font-extrabold text-white" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {Math.round(volume)}% <span className="text-sm font-normal text-[#4a5568]">/ Peak: {Math.round(peakVolume)}%</span>
            </div>
            <p className="text-xs text-[#4a5568]">Speak or make a sound to see the meter move</p>
          </div>
          <button onClick={stopTest} className="w-full py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors">Stop Test</button>
        </div>
      )}

      {state === 'done' && (
        <div className="w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center gap-4 p-6">
          <span className="text-3xl">🎤</span>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{Math.round(peakVolume)}%</div>
            <div className="text-sm text-[#4a5568] mt-1">peak microphone level</div>
            <div className="text-base font-semibold mt-2 text-[#667eea]">
              {peakVolume > 40 ? 'Microphone working well!' : peakVolume > 10 ? 'Microphone detected (low volume)' : 'Very low signal — check mic settings'}
            </div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <button onClick={() => { setState('idle'); setPeakVolume(0) }} className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors">Try Again</button>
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

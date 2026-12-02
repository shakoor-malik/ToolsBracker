'use client'

import { useState, useEffect } from 'react'
import { getSessionId, setPersonalBest, countryToFlag, COUNTRY_NAMES, SCORE_CONFIG } from '@/lib/leaderboard'

interface Props {
  toolId: string
  score: number
  durationMs?: number
  locale?: 'en' | 'es' | 'pt'
  onClose: () => void
  onSubmitted: (percentile: number, country: string) => void
}

export default function ScoreSubmitModal({ toolId, score, durationMs, locale = 'en', onClose, onSubmitted }: Props) {
  const cfg = SCORE_CONFIG[toolId]
  const isPt = locale === 'pt'
  const L = isPt
    ? {
        nameMin: 'O nome precisa ter pelo menos 2 caracteres',
        nameMax: 'O nome pode ter no máximo 20 caracteres',
        subFailed: 'Falha ao enviar',
        netErr: 'Erro de conexão, tente de novo',
        title: 'Entrar no ranking',
        subtitle: 'Digite seu nome para aparecer no top 10 global',
        yourName: 'Seu nome',
        namePlaceholder: 'ex.: MiraDeOuro99',
        country: 'País',
        detecting: '(detectando…)',
        skip: 'Pular',
        submit: 'Enviar pontuação',
        submitting: 'Enviando…',
      }
    : {
        nameMin: 'Name must be at least 2 characters',
        nameMax: 'Name must be 20 characters or less',
        subFailed: 'Submission failed',
        netErr: 'Network error — please try again',
        title: 'Submit to Leaderboard',
        subtitle: 'Enter your name to appear on the global top 10',
        yourName: 'Your Name',
        namePlaceholder: 'e.g. SpeedDemon99',
        country: 'Country',
        detecting: '(detecting…)',
        skip: 'Skip',
        submit: 'Submit Score',
        submitting: 'Submitting…',
      }
  const [name, setName] = useState('')
  const [country, setCountry] = useState('US')
  const [detecting, setDetecting] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // auto-detect country
  useEffect(() => {
    setPersonalBest(toolId, score)
    fetch('/api/geo')
      .then(r => r.json())
      .then(d => { if (d.country_code) setCountry(d.country_code) })
      .catch(() => {})
      .finally(() => setDetecting(false))
  }, [toolId, score])

  const handleSubmit = async () => {
    const trimmed = name.trim()
    if (trimmed.length < 2) { setError(L.nameMin); return }
    if (trimmed.length > 20) { setError(L.nameMax); return }

    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/scores/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool_id: toolId,
          player_name: trimmed,
          country,
          score,
          duration_ms: durationMs,
          session_id: getSessionId(),
        }),
      })
      const json = await res.json()
      if (!res.ok) { setError(json.error ?? L.subFailed); setSubmitting(false); return }
      onSubmitted(json.percentile ?? 100, country)
    } catch {
      setError(L.netErr)
      setSubmitting(false)
    }
  }

  if (!cfg) return null

  const locStr = isPt ? 'pt-BR' : 'en-US'
  const displayScore = Number.isInteger(score)
    ? score.toLocaleString(locStr)
    : score.toLocaleString(locStr, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-7 flex flex-col gap-5">
        {/* Score display */}
        <div className="text-center">
          <div className="text-5xl font-extrabold text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            {displayScore}
          </div>
          <div className="text-sm text-[#4a5568] mt-1">{cfg.unit}</div>
        </div>

        <div className="text-center">
          <h2 className="font-bold text-lg text-[#1a1a2e]">{L.title}</h2>
          <p className="text-xs text-[#4a5568] mt-1">{L.subtitle}</p>
        </div>

        {/* Name input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide">{L.yourName}</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder={L.namePlaceholder}
            maxLength={20}
            className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20"
            autoFocus
          />
        </div>

        {/* Country selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wide">
            {L.country} {detecting && <span className="text-[#4a5568] normal-case">{L.detecting}</span>}
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg pointer-events-none">{countryToFlag(country)}</span>
            <select
              value={country}
              onChange={e => setCountry(e.target.value)}
              className="w-full border border-[#e2e8f0] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#667eea] focus:ring-2 focus:ring-[#667eea]/20 appearance-none bg-white"
            >
              {Object.entries(COUNTRY_NAMES).sort((a, b) => a[1].localeCompare(b[1])).map(([code, label]) => (
                <option key={code} value={code}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="text-red-500 text-xs text-center">{error}</p>}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-[#e2e8f0] text-[#4a5568] text-sm font-semibold hover:bg-[#f8f9ff] transition-colors"
          >
            {L.skip}
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting || name.trim().length < 2}
            className="flex-1 py-2.5 rounded-xl bg-[#667eea] text-white text-sm font-bold hover:bg-[#5a6fd8] transition-colors disabled:opacity-50"
          >
            {submitting ? L.submitting : L.submit}
          </button>
        </div>
      </div>
    </div>
  )
}

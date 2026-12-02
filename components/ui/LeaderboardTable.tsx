'use client'

import { useState, useEffect, useCallback } from 'react'
import { countryToFlag, COUNTRY_NAMES } from '@/lib/leaderboard'

interface Row {
  id: string
  player_name: string
  country: string
  score: number
  score_unit: string
  created_at: string
}

interface Props {
  toolId: string
  unit: string
  direction: 'higher' | 'lower'
  userCountry: string
  locale?: 'en' | 'es' | 'pt'
}

const FILTER_LABELS = {
  en: { all: 'All Time', week: 'This Week', today: 'Today', country: 'My Country' },
  pt: { all: 'Geral', week: 'Esta semana', today: 'Hoje', country: 'Meu país' },
}

type FilterId = 'all' | 'week' | 'today' | 'country'
const FILTER_IDS: FilterId[] = ['all', 'week', 'today', 'country']

export default function LeaderboardTable({ toolId, unit, direction, userCountry, locale = 'en' }: Props) {
  const isPt = locale === 'pt'
  const labels = isPt ? FILTER_LABELS.pt : FILTER_LABELS.en
  const L = isPt
    ? { title: '🏆 Ranking', loading: 'Carregando…', empty: 'Nenhuma pontuação ainda, seja o primeiro!', player: 'Jogador' }
    : { title: '🏆 Leaderboard', loading: 'Loading…', empty: 'No scores yet — be the first!', player: 'Player' }
  const [filter, setFilter] = useState<FilterId>('all')
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)

  const fetchRows = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ filter })
      if (filter === 'country' && userCountry) params.set('country', userCountry)
      const res = await fetch(`/api/scores/${toolId}?${params}`)
      const json = await res.json()
      setRows(json.rows ?? [])
    } catch {
      // silent — table just stays empty
    } finally {
      setLoading(false)
    }
  }, [toolId, filter, userCountry])

  useEffect(() => {
    fetchRows()
    const id = setInterval(fetchRows, 60_000)
    return () => clearInterval(id)
  }, [fetchRows])

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-base text-[#1a1a2e]">{L.title}</h2>
        <div className="flex gap-1">
          {FILTER_IDS.map(id => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={[
                'text-xs px-3 py-1 rounded-full font-semibold transition-colors',
                filter === id
                  ? 'bg-[#667eea] text-white'
                  : 'bg-[#f0f4ff] text-[#4a5568] hover:bg-[#e0e7ff]',
              ].join(' ')}
            >
              {id === 'country' && userCountry ? `${countryToFlag(userCountry)} ${labels[id]}` : labels[id]}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[#e2e8f0] overflow-hidden bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-10 text-[#4a5568] text-sm">{L.loading}</div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2 text-center">
            <span className="text-3xl">🏁</span>
            <p className="text-sm text-[#4a5568]">{L.empty}</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f8f9ff] text-[#4a5568] text-xs uppercase tracking-wide">
                <th className="py-2.5 px-4 text-left font-semibold w-10">#</th>
                <th className="py-2.5 px-4 text-left font-semibold">{L.player}</th>
                <th className="py-2.5 px-4 text-right font-semibold">{unit}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.id}
                  className={[
                    'border-t border-[#f0f4ff] transition-colors',
                    i === 0 ? 'bg-[#fffbeb]' : 'hover:bg-[#fafbff]',
                  ].join(' ')}
                >
                  <td className="py-2.5 px-4 font-bold text-[#4a5568]">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="mr-2">{countryToFlag(row.country)}</span>
                    <span className="font-medium text-[#1a1a2e]">{row.player_name}</span>
                    {row.country && (
                      <span className="ml-1.5 text-[11px] text-[#a0aec0]">
                        {COUNTRY_NAMES[row.country] ?? row.country}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right font-bold text-[#667eea]">
                    {typeof row.score === 'number' && !Number.isInteger(row.score)
                      ? row.score.toLocaleString(isPt ? 'pt-BR' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                      : row.score.toLocaleString(isPt ? 'pt-BR' : 'en-US')}
                    <span className="ml-1 font-normal text-[#a0aec0] text-xs">{unit}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

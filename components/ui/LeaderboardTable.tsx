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
}

const FILTERS = [
  { id: 'all',     label: 'All Time' },
  { id: 'week',    label: 'This Week' },
  { id: 'today',   label: 'Today' },
  { id: 'country', label: 'My Country' },
] as const

type FilterId = typeof FILTERS[number]['id']

// Hide the leaderboard entirely until a tool has at least this many all-time
// scores. A board with 0-2 entries reads as thin, unfinished content, so we
// only surface the ranking once there is a real one to show.
const MIN_SCORES = 3

export default function LeaderboardTable({ toolId, unit, userCountry }: Props) {
  const [filter, setFilter] = useState<FilterId>('all')
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  // null = still checking the all-time count; false = too few scores, hidden;
  // true = enough scores to show. We only ever promote to true, never demote.
  const [visible, setVisible] = useState<boolean | null>(null)

  const fetchRows = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ filter })
      if (filter === 'country' && userCountry) params.set('country', userCountry)
      const res = await fetch(`/api/scores/${toolId}?${params}`)
      const json = await res.json()
      const fetched: Row[] = json.rows ?? []
      setRows(fetched)
      // The default 'all' view doubles as the visibility gate: its row count
      // reflects the tool's all-time total (the API limit sits well above
      // MIN_SCORES), so a tool with a real ranking is promoted and stays shown
      // even if a narrower filter (Today / My Country) returns fewer rows.
      if (filter === 'all') setVisible(fetched.length >= MIN_SCORES)
    } catch {
      // silent — table just stays empty
    } finally {
      setLoading(false)
    }
  }, [toolId, filter, userCountry])

  useEffect(() => {
    // Legitimate data-fetch-and-poll effect: it fetches the leaderboard once and
    // refreshes every 60s. The only synchronous setState it reaches is
    // setLoading(true); on mount that is a no-op (loading starts true), and on a
    // filter change it correctly shows the refetch spinner. The set-state-in-effect
    // rule is a false positive for this pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRows()
    const id = setInterval(fetchRows, 60_000)
    return () => clearInterval(id)
  }, [fetchRows])

  // Stay out of the page until we know the tool has a real ranking to show.
  if (visible !== true) return null

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-base text-[#1a1a2e]">🏆 Leaderboard</h2>
        <div className="flex gap-1">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={[
                'text-xs px-3 py-1 rounded-full font-semibold transition-colors',
                filter === f.id
                  ? 'bg-[#667eea] text-white'
                  : 'bg-[#f0f4ff] text-[#4a5568] hover:bg-[#e0e7ff]',
              ].join(' ')}
            >
              {f.id === 'country' && userCountry ? `${countryToFlag(userCountry)} ${f.label}` : f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[#e2e8f0] overflow-hidden bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-10 text-[#4a5568] text-sm">Loading…</div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2 text-center">
            <span className="text-3xl">🏁</span>
            <p className="text-sm text-[#4a5568]">No scores yet — be the first!</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f8f9ff] text-[#4a5568] text-xs uppercase tracking-wide">
                <th className="py-2.5 px-4 text-left font-semibold w-10">#</th>
                <th className="py-2.5 px-4 text-left font-semibold">Player</th>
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
                      ? row.score.toFixed(2)
                      : row.score.toLocaleString()}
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

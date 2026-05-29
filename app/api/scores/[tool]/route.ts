import { NextRequest, NextResponse } from 'next/server'
import { getServerSupabase } from '@/lib/supabase'
import { SCORE_CONFIG } from '@/lib/leaderboard'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ tool: string }> }
) {
  const { tool } = await params
  const cfg = SCORE_CONFIG[tool]
  if (!cfg) return NextResponse.json({ error: 'Unknown tool' }, { status: 404 })

  const { searchParams } = new URL(req.url)
  const filter = searchParams.get('filter') ?? 'all'     // all | today | week | country
  const countryCode = searchParams.get('country') ?? ''
  const scoreParam = searchParams.get('score')            // for percentile computation

  const supabase = getServerSupabase()

  let query = supabase
    .from('scores')
    .select('id, player_name, country, score, score_unit, created_at')
    .eq('tool_id', tool)

  // time filter
  if (filter === 'today') {
    const start = new Date(); start.setHours(0,0,0,0)
    query = query.gte('created_at', start.toISOString())
  } else if (filter === 'week') {
    const start = new Date(Date.now() - 7 * 86400_000)
    query = query.gte('created_at', start.toISOString())
  } else if (filter === 'country' && countryCode) {
    query = query.eq('country', countryCode.toUpperCase())
  }

  // sort
  query = cfg.direction === 'higher'
    ? query.order('score', { ascending: false })
    : query.order('score', { ascending: true })

  query = query.limit(10)

  const { data, error } = await query
  if (error) {
    console.error('Leaderboard fetch error:', error)
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }

  // percentile for a specific score
  let percentile: number | null = null
  if (scoreParam !== null) {
    const numScore = parseFloat(scoreParam)
    if (!isNaN(numScore)) {
      const { count: total } = await supabase
        .from('scores')
        .select('id', { count: 'exact', head: true })
        .eq('tool_id', tool)

      const betterQuery = cfg.direction === 'higher'
        ? supabase.from('scores').select('id', { count: 'exact', head: true }).eq('tool_id', tool).gt('score', numScore)
        : supabase.from('scores').select('id', { count: 'exact', head: true }).eq('tool_id', tool).lt('score', numScore)

      const { count: beaten } = await betterQuery

      percentile = total && total > 0
        ? Math.round(((total - (beaten ?? 0)) / total) * 100)
        : 100
    }
  }

  return NextResponse.json({ rows: data ?? [], percentile, unit: cfg.unit, direction: cfg.direction })
}

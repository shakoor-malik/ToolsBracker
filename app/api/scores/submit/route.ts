import { NextRequest, NextResponse } from 'next/server'
import { getServerSupabase } from '@/lib/supabase'
import { SCORE_CONFIG } from '@/lib/leaderboard'
import { isNameAllowed } from '@/lib/moderation'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { tool_id, player_name, country, score, duration_ms, session_id } = body

    // --- basic validation ---
    if (!tool_id || !player_name || !country || score === undefined || !session_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const cfg = SCORE_CONFIG[tool_id]
    if (!cfg) return NextResponse.json({ error: 'Unknown tool' }, { status: 400 })

    const cleanName = String(player_name).trim()
    if (cleanName.length < 2 || cleanName.length > 20) {
      return NextResponse.json({ error: 'Name must be 2-20 characters' }, { status: 400 })
    }
    if (!isNameAllowed(cleanName)) {
      return NextResponse.json({ error: 'That name is not allowed — please choose a different one' }, { status: 400 })
    }

    const cleanCountry = String(country).toUpperCase().slice(0, 2)
    if (!/^[A-Z]{2}$/.test(cleanCountry)) {
      return NextResponse.json({ error: 'Invalid country code' }, { status: 400 })
    }

    const numScore = parseFloat(score)
    if (isNaN(numScore) || numScore < cfg.min || numScore > cfg.max) {
      return NextResponse.json({ error: 'Score out of range' }, { status: 400 })
    }

    const supabase = getServerSupabase()

    // --- rate limit: max 3 submissions per session per tool per hour ---
    const oneHourAgo = new Date(Date.now() - 3600_000).toISOString()
    const { count } = await supabase
      .from('scores')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', session_id)
      .eq('tool_id', tool_id)
      .gte('created_at', oneHourAgo)

    if ((count ?? 0) >= 3) {
      return NextResponse.json({ error: 'Rate limit: max 3 submissions per hour per tool' }, { status: 429 })
    }

    // --- insert ---
    const { data, error } = await supabase.from('scores').insert({
      tool_id,
      player_name: cleanName,
      country: cleanCountry,
      score: numScore,
      score_unit: cfg.unit,
      direction: cfg.direction,
      duration_ms: duration_ms ?? null,
      session_id,
    }).select('id').single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    // --- compute percentile ---
    const { count: total } = await supabase
      .from('scores')
      .select('id', { count: 'exact', head: true })
      .eq('tool_id', tool_id)

    const betterFilter = cfg.direction === 'higher'
      ? supabase.from('scores').select('id', { count: 'exact', head: true }).eq('tool_id', tool_id).gt('score', numScore)
      : supabase.from('scores').select('id', { count: 'exact', head: true }).eq('tool_id', tool_id).lt('score', numScore)

    const { count: beaten } = await betterFilter

    const percentile = total && total > 0
      ? Math.round(((total - (beaten ?? 0)) / total) * 100)
      : 100

    return NextResponse.json({ id: data.id, percentile })
  } catch (e) {
    console.error('Submit route error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  // Vercel injects this header automatically in production — instant, no external call
  const vercelCountry = req.headers.get('x-vercel-ip-country')
  if (vercelCountry) {
    return NextResponse.json({ country_code: vercelCountry }, {
      headers: { 'Cache-Control': 'private, max-age=3600' },
    })
  }

  // Dev fallback: proxy through server so browser extensions can't intercept
  try {
    const res = await fetch('https://ipapi.co/json/', {
      signal: AbortSignal.timeout(3000),
      headers: { 'User-Agent': 'toolsbracker.com/1.0' },
    })
    const data = await res.json()
    return NextResponse.json(
      { country_code: data.country_code ?? 'US' },
      { headers: { 'Cache-Control': 'private, max-age=3600' } }
    )
  } catch {
    return NextResponse.json({ country_code: 'US' })
  }
}

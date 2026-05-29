import { NextRequest, NextResponse } from 'next/server'
import { getServerSupabase } from '@/lib/supabase'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    const n = String(name).trim()
    const e = String(email).trim().toLowerCase()
    const s = String(subject).trim()
    const m = String(message).trim()

    if (n.length < 2 || n.length > 100) {
      return NextResponse.json({ error: 'Name must be 2–100 characters.' }, { status: 400 })
    }
    if (!EMAIL_RE.test(e) || e.length > 254) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }
    if (s.length < 2 || s.length > 200) {
      return NextResponse.json({ error: 'Subject is invalid.' }, { status: 400 })
    }
    if (m.length < 10 || m.length > 5000) {
      return NextResponse.json({ error: 'Message must be 10–5000 characters.' }, { status: 400 })
    }

    const supabase = getServerSupabase()

    const { error } = await supabase.from('contact_submissions').insert({
      name: n,
      email: e,
      subject: s,
      message: m,
    })

    if (error) {
      console.error('Contact insert error:', error)
      return NextResponse.json(
        { error: 'Could not save your message. Please email us at contact@toolsbracker.com.' },
        { status: 500 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact route error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}

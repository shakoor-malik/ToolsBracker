import { NextRequest, NextResponse } from 'next/server'
import { TOOLS } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts'

const SITE = 'https://toolsbracker.com'
const BING = 'https://www.bing.com/indexnow'

export async function POST(req: NextRequest) {
  const key = process.env.INDEXNOW_KEY
  if (!key) {
    return NextResponse.json({ error: 'INDEXNOW_KEY not configured' }, { status: 500 })
  }

  const secret = process.env.INDEXNOW_SECRET
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const customUrls: string[] = body.urls ?? []

  const urlList = customUrls.length > 0
    ? customUrls
    : [
        SITE,
        `${SITE}/blog`,
        ...TOOLS.map((t) => `${SITE}/${t.id}`),
        ...BLOG_POSTS.map((p) => `${SITE}/blog/${p.slug}`),
      ]

  const res = await fetch(BING, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'toolsbracker.com',
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList,
    }),
  })

  if (!res.ok) {
    return NextResponse.json(
      { error: `Bing returned ${res.status}`, detail: await res.text() },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true, submitted: urlList.length })
}

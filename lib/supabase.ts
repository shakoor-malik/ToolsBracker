import { createClient, SupabaseClient } from '@supabase/supabase-js'

// ---------------------------------------------------------------------------
// Client-side Supabase (anon key — safe to expose, respects RLS)
// ---------------------------------------------------------------------------
let _client: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!_client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) throw new Error('Missing Supabase public env vars')
    _client = createClient(url, key)
  }
  return _client
}

// ---------------------------------------------------------------------------
// Server-only Supabase (service role key — bypasses RLS, NEVER expose to client)
// Only call this from API routes / server components
// ---------------------------------------------------------------------------
let _server: SupabaseClient | null = null

export function getServerSupabase(): SupabaseClient {
  if (!_server) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    // Falls back to anon key if service role key isn't set — RLS policies handle auth
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) throw new Error('Missing Supabase env vars')
    _server = createClient(url, key, {
      auth: { persistSession: false },
    })
  }
  return _server
}

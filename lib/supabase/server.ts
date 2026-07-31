import { createClient as createSupabaseClient } from '@supabase/supabase-js'

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || ''
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || ''
  return { url, key }
}

// Service role client — solo para uso en server (bot, API routes que necesitan bypass RLS)
export function createServiceClient() {
  const { url, key } = getSupabaseEnv()
  if (!url || !key) {
    return createSupabaseClient('https://example.supabase.co', 'placeholder-key')
  }

  return createSupabaseClient(url, key)
}

import { createClient } from '@supabase/supabase-js'

// Cliente con service role: solo se usa en el servidor (route handlers y Server Components).
// Saltea RLS, así que nunca se importa desde un Client Component.
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY')
  return createClient(url, key, { auth: { persistSession: false } })
}

export const BUCKET_FOTOS = 'fotos'

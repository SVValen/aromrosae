import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { comparar, exigirSesion, hashear } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const { actual, nueva } = await request.json().catch(() => ({}))
  if (typeof nueva !== 'string' || nueva.length < 6) {
    return NextResponse.json({ error: 'La contraseña nueva tiene que tener al menos 6 caracteres' }, { status: 400 })
  }

  const supabase = createServiceClient()
  const { data: u } = await supabase.from('usuarios').select('password_hash').eq('id', s.userId).single()
  if (!u || !(await comparar(String(actual ?? ''), u.password_hash))) {
    return NextResponse.json({ error: 'La contraseña actual no es correcta' }, { status: 400 })
  }

  const { error } = await supabase.from('usuarios').update({ password_hash: await hashear(nueva) }).eq('id', s.userId)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

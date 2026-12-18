import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { comparar, crearSesion } from '@/lib/auth'

// Límite simple en memoria por IP (alcanza para un catálogo chico).
const intentos = new Map<string, { n: number; hasta: number }>()

function limitado(ip: string): boolean {
  const ahora = Date.now()
  const e = intentos.get(ip)
  if (!e || ahora > e.hasta) {
    intentos.set(ip, { n: 1, hasta: ahora + 15 * 60 * 1000 })
    return false
  }
  e.n++
  return e.n > 10
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local'
  if (limitado(ip)) {
    return NextResponse.json({ error: 'Demasiados intentos. Probá de nuevo en 15 minutos.' }, { status: 429 })
  }

  const { usuario, password } = await request.json().catch(() => ({}))
  if (!usuario || !password) {
    return NextResponse.json({ error: 'Completá usuario y contraseña' }, { status: 400 })
  }

  const { data: u } = await createServiceClient()
    .from('usuarios')
    .select('id, nombre, password_hash')
    .eq('usuario', String(usuario).trim().toLowerCase())
    .maybeSingle()

  if (!u || !(await comparar(String(password), u.password_hash))) {
    return NextResponse.json({ error: 'Usuario o contraseña incorrectos' }, { status: 401 })
  }

  await crearSesion({ userId: u.id, nombre: u.nombre })
  return NextResponse.json({ ok: true })
}

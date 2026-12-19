import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createServiceClient } from '@/lib/supabase'
import { exigirSesion } from '@/lib/auth'
import { soloDigitos, usuarioInstagram } from '@/lib/formato'

export async function PATCH(request: NextRequest) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const body = await request.json().catch(() => ({}))
  const texto = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null)

  const updates: Record<string, string | null> = {}
  if ('nombre' in body) {
    const nombre = texto(body.nombre)
    if (!nombre) return NextResponse.json({ error: 'El nombre no puede quedar vacío' }, { status: 400 })
    updates.nombre = nombre
  }
  if ('descripcion' in body) updates.descripcion = texto(body.descripcion)
  if ('whatsapp' in body) updates.whatsapp = texto(soloDigitos(String(body.whatsapp ?? '')))
  if ('instagram' in body) updates.instagram = usuarioInstagram(texto(body.instagram))
  if ('logo_url' in body) {
    const url = texto(body.logo_url)
    updates.logo_url = url && url.startsWith('https://') ? url : null
  }

  const { error } = await createServiceClient()
    .from('negocio')
    .update({ ...updates, actualizado_en: new Date().toISOString() })
    .eq('id', 1)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  revalidatePath('/', 'layout')
  return NextResponse.json({ ok: true })
}

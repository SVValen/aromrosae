import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createServiceClient, BUCKET_FOTOS } from '@/lib/supabase'
import { exigirSesion } from '@/lib/auth'
import { datosProducto } from '@/lib/validar'
import { unificarCategoria } from '@/lib/categorias'
import { rutaDesdeUrl } from '@/lib/fotos'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(request: NextRequest, { params }: Ctx) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const { id } = await params

  const body = await request.json().catch(() => ({}))
  const r = datosProducto(body)
  if (!r.datos) return NextResponse.json({ error: r.error }, { status: 400 })
  if ('categoria' in r.datos) r.datos.categoria = await unificarCategoria(r.datos.categoria as string | null)

  const { data, error } = await createServiceClient()
    .from('productos')
    .update({ ...r.datos, actualizado_en: new Date().toISOString() })
    .eq('id', id)
    .select('id, stock, activo')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  revalidatePath('/', 'layout')
  return NextResponse.json(data)
}

export async function DELETE(_request: NextRequest, { params }: Ctx) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const { id } = await params
  const supabase = createServiceClient()

  const { data: producto } = await supabase.from('productos').select('fotos_urls').eq('id', id).single()
  const { error } = await supabase.from('productos').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const rutas = (producto?.fotos_urls ?? []).map(rutaDesdeUrl).filter((r: string | null): r is string => !!r)
  if (rutas.length) await supabase.storage.from(BUCKET_FOTOS).remove(rutas)

  revalidatePath('/', 'layout')
  return NextResponse.json({ ok: true })
}

import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { createServiceClient } from '@/lib/supabase'
import { exigirSesion } from '@/lib/auth'
import { datosProducto } from '@/lib/validar'
import { unificarCategoria } from '@/lib/categorias'
import { CAMPOS_PRODUCTO } from '@/lib/datos'

export async function GET() {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const { data, error } = await createServiceClient()
    .from('productos')
    .select(CAMPOS_PRODUCTO)
    .order('creado_en', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s

  const body = await request.json().catch(() => ({}))
  const r = datosProducto({ nombre: '', ...body })
  if (!r.datos) return NextResponse.json({ error: r.error }, { status: 400 })
  if ('categoria' in r.datos) r.datos.categoria = await unificarCategoria(r.datos.categoria as string | null)

  const { data, error } = await createServiceClient()
    .from('productos')
    .insert(r.datos)
    .select('id')
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  revalidatePath('/', 'layout')
  return NextResponse.json(data, { status: 201 })
}

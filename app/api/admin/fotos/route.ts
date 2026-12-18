import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient, BUCKET_FOTOS } from '@/lib/supabase'
import { exigirSesion } from '@/lib/auth'
import { rutaDesdeUrl } from '@/lib/fotos'

const TIPOS: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

// Sube una foto (el navegador ya la achica antes de mandarla) y devuelve su URL pública.
export async function POST(request: NextRequest) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s

  const form = await request.formData()
  const archivo = form.get('foto')
  const carpeta = form.get('carpeta') === 'negocio' ? 'negocio' : 'productos'
  if (!(archivo instanceof File)) return NextResponse.json({ error: 'Falta la foto' }, { status: 400 })
  const ext = TIPOS[archivo.type]
  if (!ext) return NextResponse.json({ error: 'Formato no soportado (usá JPG, PNG o WEBP)' }, { status: 400 })
  if (archivo.size > 8 * 1024 * 1024) return NextResponse.json({ error: 'La foto es muy pesada' }, { status: 400 })

  const ruta = `${carpeta}/${crypto.randomUUID()}.${ext}`
  const supabase = createServiceClient()
  const { error } = await supabase.storage
    .from(BUCKET_FOTOS)
    .upload(ruta, archivo, { contentType: archivo.type, cacheControl: '31536000' })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const { data } = supabase.storage.from(BUCKET_FOTOS).getPublicUrl(ruta)
  return NextResponse.json({ url: data.publicUrl })
}

export async function DELETE(request: NextRequest) {
  const s = await exigirSesion()
  if (s instanceof NextResponse) return s
  const { url } = await request.json().catch(() => ({}))
  const ruta = typeof url === 'string' ? rutaDesdeUrl(url) : null
  if (!ruta) return NextResponse.json({ error: 'URL inválida' }, { status: 400 })
  await createServiceClient().storage.from(BUCKET_FOTOS).remove([ruta])
  return NextResponse.json({ ok: true })
}

import { createServiceClient } from './supabase'
import type { Negocio, Producto } from './types'

const NEGOCIO_DEFAULT: Negocio = {
  nombre: 'Aroma Rosae',
  descripcion: 'Velas artesanales hechas a mano',
  whatsapp: null,
  instagram: null,
  logo_url: null,
}

export const CAMPOS_PRODUCTO = 'id, nombre, descripcion, precio, stock, categoria, aromas, fotos_urls, activo, destacado, creado_en'

export async function getNegocio(): Promise<Negocio> {
  try {
    const { data } = await createServiceClient()
      .from('negocio')
      .select('nombre, descripcion, whatsapp, instagram, logo_url')
      .eq('id', 1)
      .single()
    return data ? { ...NEGOCIO_DEFAULT, ...data } : NEGOCIO_DEFAULT
  } catch {
    return NEGOCIO_DEFAULT
  }
}

export async function getProductosPublicos(): Promise<Producto[]> {
  try {
    const { data } = await createServiceClient()
      .from('productos')
      .select(CAMPOS_PRODUCTO)
      .eq('activo', true)
      .order('destacado', { ascending: false })
      .order('creado_en', { ascending: false })
    return (data as Producto[]) ?? []
  } catch {
    return []
  }
}

export async function getProductoPublico(id: string): Promise<Producto | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null
  try {
    const { data } = await createServiceClient()
      .from('productos')
      .select(CAMPOS_PRODUCTO)
      .eq('id', id)
      .eq('activo', true)
      .maybeSingle()
    return (data as Producto) ?? null
  } catch {
    return null
  }
}

export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_BASE_URL) return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}

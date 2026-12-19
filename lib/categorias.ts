import { claveCategoria } from './texto'
import { createServiceClient } from './supabase'

// Sugerencias para el formulario de producto, sacadas de lo que ya está cargado.
export async function getSugerencias(): Promise<{ categorias: string[]; aromas: string[] }> {
  const { data } = await createServiceClient().from('productos').select('categoria, aromas').order('creado_en')
  const categorias = new Set<string>()
  const aromas = new Set<string>()
  for (const p of data ?? []) {
    if (p.categoria) categorias.add(p.categoria)
    for (const a of (p.aromas as string[]) ?? []) aromas.add(a)
  }
  return { categorias: Array.from(categorias).sort(), aromas: Array.from(aromas) }
}

// Si ya existe una categoría parecida, devuelve esa (con su forma original) en vez de crear otra.
export async function unificarCategoria(nombre: string | null | undefined): Promise<string | null> {
  if (!nombre) return null
  const { categorias } = await getSugerencias()
  const clave = claveCategoria(nombre)
  return categorias.find(c => claveCategoria(c) === clave) ?? nombre
}

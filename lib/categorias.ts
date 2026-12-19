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

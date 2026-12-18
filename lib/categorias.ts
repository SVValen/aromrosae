import { createServiceClient } from './supabase'

export async function getCategorias(): Promise<string[]> {
  const { data } = await createServiceClient().from('productos').select('categoria').not('categoria', 'is', null)
  return Array.from(new Set((data ?? []).map(d => d.categoria as string))).sort()
}

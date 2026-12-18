import { BUCKET_FOTOS } from './supabase'

// https://xxx.supabase.co/storage/v1/object/public/fotos/productos/abc.jpg -> productos/abc.jpg
export function rutaDesdeUrl(url: string): string | null {
  const marca = `/storage/v1/object/public/${BUCKET_FOTOS}/`
  const i = url.indexOf(marca)
  return i === -1 ? null : decodeURIComponent(url.slice(i + marca.length).split('?')[0])
}

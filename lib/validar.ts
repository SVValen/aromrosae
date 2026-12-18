// Normaliza el cuerpo que manda el formulario de producto del admin.
type Resultado = { error: string; datos?: undefined } | { error?: undefined; datos: Record<string, unknown> }

export function datosProducto(body: Record<string, unknown>): Resultado {
  const texto = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null)
  const lista = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim() !== '').map(x => x.trim()) : []

  const out: Record<string, unknown> = {}
  if ('nombre' in body) out.nombre = texto(body.nombre)
  if ('descripcion' in body) out.descripcion = texto(body.descripcion)
  if ('categoria' in body) out.categoria = texto(body.categoria)
  if ('precio' in body) {
    const p = body.precio === '' || body.precio === null ? null : Number(body.precio)
    out.precio = p === null || (Number.isFinite(p) && p >= 0) ? p : undefined
  }
  if ('stock' in body) {
    const s = Math.floor(Number(body.stock))
    out.stock = Number.isFinite(s) && s >= 0 ? s : undefined
  }
  if ('aromas' in body) out.aromas = lista(body.aromas)
  if ('fotos_urls' in body) out.fotos_urls = lista(body.fotos_urls).filter(u => u.startsWith('https://'))
  if ('activo' in body) out.activo = Boolean(body.activo)
  if ('destacado' in body) out.destacado = Boolean(body.destacado)

  const invalido = Object.entries(out).find(([, v]) => v === undefined)
  if (invalido) return { error: `Valor inválido en "${invalido[0]}"` }
  if ('nombre' in out && !out.nombre) return { error: 'El producto necesita un nombre' }
  return { datos: out }
}

export function formatoPrecio(precio: number | null | undefined): string {
  if (precio === null || precio === undefined) return 'Consultar precio'
  return `$${Number(precio).toLocaleString('es-AR', { maximumFractionDigits: 2 })}`
}

export function soloDigitos(valor: string): string {
  return valor.replace(/\D/g, '')
}

// Acepta "@usuario", "usuario" o un link completo de Instagram y devuelve solo el usuario.
export function usuarioInstagram(valor: string | null | undefined): string | null {
  if (!valor) return null
  const limpio = valor.trim()
  const deLink = limpio.match(/instagram\.com\/([^/?#\s]+)/i)
  const usuario = (deLink ? deLink[1] : limpio).replace(/^@/, '').replace(/\/$/, '')
  return /^[A-Za-z0-9._]{1,30}$/.test(usuario) ? usuario : null
}

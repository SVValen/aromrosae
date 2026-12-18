export function formatoPrecio(precio: number | null | undefined): string {
  if (precio === null || precio === undefined) return 'Consultar precio'
  return `$${Number(precio).toLocaleString('es-AR', { maximumFractionDigits: 2 })}`
}

export function soloDigitos(valor: string): string {
  return valor.replace(/\D/g, '')
}

import type { ItemPedido } from './types'
import { formatoPrecio } from './formato'

function armarUrl(whatsapp: string | null, lineas: string[]): string | null {
  if (!whatsapp) return null
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(lineas.join('\n'))}`
}

export function waProducto(opts: {
  whatsapp: string | null
  tienda: string
  nombre: string
  precio: number | null
  aroma?: string | null
  cantidad?: number
  url?: string
  sinStock?: boolean
}): string | null {
  const { whatsapp, tienda, nombre, precio, aroma, cantidad = 1, url, sinStock } = opts
  const lineas = [
    `¡Hola ${tienda}! 🌸`,
    '',
    sinStock ? 'Quería consultar cuándo vuelve a haber de esta vela:' : 'Me interesa esta vela:',
    `*${cantidad > 1 ? `${cantidad} x ` : ''}${nombre}*`,
    aroma ? `Aroma: ${aroma}` : '',
    precio !== null ? `Precio: ${formatoPrecio(precio)}` : '',
    url ? `\n${url}` : '',
  ].filter(l => l !== '')
  return armarUrl(whatsapp, lineas)
}

export function waPedido(opts: { whatsapp: string | null; tienda: string; items: ItemPedido[] }): string | null {
  const { whatsapp, tienda, items } = opts
  if (items.length === 0) return null
  const detalle = items.map(i => {
    const extra = i.aroma ? ` (${i.aroma})` : ''
    const precio = i.precio !== null ? ` — ${formatoPrecio(i.precio * i.cantidad)}` : ''
    return `• ${i.cantidad} x ${i.nombre}${extra}${precio}`
  })
  const conPrecio = items.every(i => i.precio !== null)
  const total = items.reduce((acc, i) => acc + (i.precio ?? 0) * i.cantidad, 0)
  return armarUrl(whatsapp, [
    `¡Hola ${tienda}! 🌸`,
    '',
    'Quiero hacer este pedido:',
    ...detalle,
    conPrecio ? `\nTotal: ${formatoPrecio(total)}` : '',
  ].filter(l => l !== ''))
}

export function waConsulta(whatsapp: string | null, tienda: string): string | null {
  return armarUrl(whatsapp, [`¡Hola ${tienda}! 🌸 Quería hacerte una consulta.`])
}

// Mensaje para que la dueña comparta el catálogo con sus contactos (WhatsApp elige a quién).
export function waCompartirCatalogo(tienda: string, url: string): string {
  const texto = [
    '¡Hola! 🌸',
    `Te comparto el catálogo de *${tienda}*, mis velas artesanales hechas a mano con mucho amor 🕯️✨`,
    '',
    `Mirá todos los modelos y aromas acá 👉 ${url}`,
    '',
    'Si te gusta alguna, me escribís y te la preparo 💕',
  ].join('\n')
  return `https://wa.me/?text=${encodeURIComponent(texto)}`
}

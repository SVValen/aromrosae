export interface Producto {
  id: string
  nombre: string
  descripcion: string | null
  precio: number | null
  stock: number
  categoria: string | null
  aromas: string[]
  fotos_urls: string[]
  activo: boolean
  destacado: boolean
  creado_en: string
}

export interface Negocio {
  nombre: string
  descripcion: string | null
  whatsapp: string | null
  instagram: string | null
  logo_url: string | null
}

export interface ItemPedido {
  productoId: string
  nombre: string
  precio: number | null
  aroma: string | null
  cantidad: number
  foto: string | null
}

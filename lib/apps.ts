// Las dos "apps" instalables en el celular: el catálogo (para clientes) y el panel (para cargar velas).
export const APPS = {
  catalogo: { fondo: '#fbf6f0', tema: '#fbf6f0' },
  panel: { fondo: '#b4536f', tema: '#b4536f' },
} as const

export type App = keyof typeof APPS
export const TAMANOS = [180, 192, 512] as const

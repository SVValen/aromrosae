import type { MetadataRoute } from 'next'
import { getNegocio } from '@/lib/datos'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const negocio = await getNegocio()
  return {
    id: '/',
    name: `${negocio.nombre} · Catálogo`,
    short_name: negocio.nombre,
    description: negocio.descripcion ?? 'Catálogo de velas',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#fbf6f0',
    theme_color: '#fbf6f0',
    lang: 'es-AR',
    icons: [
      { src: '/iconos/catalogo/192.png', sizes: '192x192', type: 'image/png' },
      { src: '/iconos/catalogo/512.png', sizes: '512x512', type: 'image/png' },
      { src: '/iconos/catalogo/512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}

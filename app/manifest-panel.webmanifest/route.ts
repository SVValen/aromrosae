// Manifest de la app "Mis velas" (panel de carga). Tiene otro id y otro scope que el catálogo,
// así en Android se pueden instalar las dos como apps separadas.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    {
      id: '/admin',
      name: 'Mis velas · Cargar productos',
      short_name: 'Mis velas',
      description: 'Panel para cargar velas y stock',
      start_url: '/admin',
      scope: '/admin',
      display: 'standalone',
      background_color: '#fbf6f0',
      theme_color: '#b4536f',
      lang: 'es-AR',
      icons: [
        { src: '/iconos/panel/192.png', sizes: '192x192', type: 'image/png' },
        { src: '/iconos/panel/512.png', sizes: '512x512', type: 'image/png' },
        { src: '/iconos/panel/512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  )
}

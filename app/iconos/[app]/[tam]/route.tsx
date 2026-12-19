import { ImageResponse } from 'next/og'
import { getNegocio } from '@/lib/datos'
import { APPS, TAMANOS, type App } from '@/lib/apps'

export const revalidate = 3600

// Íconos PNG para instalar las apps en el celular.
// Catálogo: el logo del negocio (o la inicial). Panel "Mis velas": vela con un lápiz, en rosa.
export async function GET(_req: Request, { params }: { params: Promise<{ app: string; tam: string }> }) {
  const { app, tam } = await params
  const lado = Number(tam.replace('.png', ''))
  if (!(app in APPS) || !TAMANOS.includes(lado as (typeof TAMANOS)[number])) {
    return new Response('No encontrado', { status: 404 })
  }

  if ((app as App) === 'panel') {
    const u = lado / 100
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#b4536f', position: 'relative' }}>
          {/* llama */}
          <div style={{ position: 'absolute', left: 39 * u, top: 18 * u, width: 14 * u, height: 19 * u, background: '#fbd6a0', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }} />
          {/* mecha */}
          <div style={{ position: 'absolute', left: 45 * u, top: 35 * u, width: 2 * u, height: 6 * u, background: '#3d2b2f' }} />
          {/* vela */}
          <div style={{ position: 'absolute', left: 30 * u, top: 40 * u, width: 32 * u, height: 38 * u, background: '#fbf6f0', borderRadius: 6 * u }} />
          {/* cartel "+" */}
          <div style={{ position: 'absolute', left: 53 * u, top: 54 * u, width: 26 * u, height: 26 * u, borderRadius: 13 * u, background: '#3d2b2f', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 * u, fontWeight: 700 }}>
            +
          </div>
        </div>
      ),
      { width: lado, height: lado },
    )
  }

  const negocio = await getNegocio()
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fbf6f0' }}>
        {negocio.logo_url ? (
          // eslint-disable-next-line jsx-a11y/alt-text
          <img src={negocio.logo_url} width={lado * 0.8} height={lado * 0.8} style={{ borderRadius: lado * 0.4, objectFit: 'cover' }} />
        ) : (
          <div style={{ width: lado * 0.8, height: lado * 0.8, borderRadius: lado * 0.4, background: '#f6e3e8', color: '#b4536f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: lado * 0.45, fontWeight: 700 }}>
            {negocio.nombre.charAt(0)}
          </div>
        )}
      </div>
    ),
    { width: lado, height: lado },
  )
}

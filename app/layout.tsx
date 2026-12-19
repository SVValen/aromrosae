import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Nunito_Sans } from 'next/font/google'
import './globals.css'
import { getBaseUrl, getNegocio } from '@/lib/datos'

const titulos = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-titulos' })
const texto = Nunito_Sans({ subsets: ['latin'], variable: '--font-texto' })

export async function generateMetadata(): Promise<Metadata> {
  const negocio = await getNegocio()
  const descripcion = negocio.descripcion ?? 'Velas artesanales'
  return {
    metadataBase: new URL(getBaseUrl()),
    title: { default: `${negocio.nombre} · Catálogo`, template: `%s · ${negocio.nombre}` },
    description: descripcion,
    openGraph: {
      title: `${negocio.nombre} · Catálogo`,
      description: descripcion,
      images: negocio.logo_url ? [negocio.logo_url] : undefined,
      type: 'website',
      locale: 'es_AR',
    },
    icons: { icon: '/iconos/catalogo/192.png', apple: '/iconos/catalogo/180.png' },
    appleWebApp: { capable: true, title: negocio.nombre, statusBarStyle: 'default' },
  }
}

export const viewport: Viewport = { themeColor: '#fbf6f0' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${titulos.variable} ${texto.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}

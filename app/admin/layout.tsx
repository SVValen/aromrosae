import type { Metadata, Viewport } from 'next'

// Todo lo que cuelga de /admin es la app "Mis velas": usa su propio manifest e ícono.
export const metadata: Metadata = {
  title: { default: 'Mis velas', template: '%s · Mis velas' },
  manifest: '/manifest-panel.webmanifest',
  icons: { icon: '/iconos/panel/192.png', apple: '/iconos/panel/180.png' },
  appleWebApp: { capable: true, title: 'Mis velas', statusBarStyle: 'default' },
  robots: { index: false },
}

export const viewport: Viewport = { themeColor: '#b4536f' }

export default function AdminRaiz({ children }: { children: React.ReactNode }) {
  return <div className="panel min-h-screen text-lg">{children}</div>
}

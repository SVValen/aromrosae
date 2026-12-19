import Link from 'next/link'
import { redirect } from 'next/navigation'
import { obtenerSesion } from '@/lib/auth'
import { BotonSalir } from './_componentes/BotonSalir'

export const dynamic = 'force-dynamic'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const sesion = await obtenerSesion()
  if (!sesion) redirect('/admin/ingresar')

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-arena bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2">
            <img src="/iconos/panel/192.png" alt="" className="h-10 w-10 rounded-xl" />
            <span className="font-serif text-3xl font-semibold">Mis velas</span>
          </Link>
          <BotonSalir />
        </div>
        <nav className="mx-auto grid max-w-3xl grid-cols-3 gap-2 px-4 pb-3 text-base font-semibold">
          <Link href="/admin" className="rounded-2xl bg-crema px-2 py-3 text-center hover:bg-arena">🕯️ Velas</Link>
          <Link href="/admin/negocio" className="rounded-2xl bg-crema px-2 py-3 text-center hover:bg-arena">⚙️ Mis datos</Link>
          <a href="/" target="_blank" className="rounded-2xl bg-crema px-2 py-3 text-center hover:bg-arena">👀 Catálogo</a>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </>
  )
}

import Link from 'next/link'
import { redirect } from 'next/navigation'
import { obtenerSesion } from '@/lib/auth'
import { BotonSalir } from './_componentes/BotonSalir'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Mis velas', robots: { index: false } }

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const sesion = await obtenerSesion()
  if (!sesion) redirect('/login')

  return (
    <div className="min-h-screen">
      <header className="border-b border-arena bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="font-serif text-2xl font-semibold">Mis velas</Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm font-semibold sm:text-base">
            <Link href="/admin" className="rounded-full px-3 py-2 hover:bg-arena">Productos</Link>
            <Link href="/admin/negocio" className="rounded-full px-3 py-2 hover:bg-arena">Mis datos</Link>
            <Link href="/" target="_blank" className="rounded-full px-3 py-2 hover:bg-arena">Ver catálogo ↗</Link>
            <BotonSalir />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6">{children}</main>
    </div>
  )
}

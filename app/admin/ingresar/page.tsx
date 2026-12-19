import { redirect } from 'next/navigation'
import { obtenerSesion } from '@/lib/auth'
import { getNegocio } from '@/lib/datos'
import { FormLogin } from './FormLogin'

export const metadata = { title: 'Ingresar' }
export const dynamic = 'force-dynamic'

export default async function Login() {
  if (await obtenerSesion()) redirect('/admin')
  const negocio = await getNegocio()
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-sm">
        <img src="/iconos/panel/192.png" alt="" className="mx-auto mb-3 h-20 w-20 rounded-2xl" />
        <h1 className="text-center font-serif text-4xl font-semibold">Mis velas</h1>
        <p className="mb-6 mt-1 text-center text-gris">{negocio.nombre} · Entrá para cargar tus velas</p>
        <FormLogin />
      </div>
    </main>
  )
}

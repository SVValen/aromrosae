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
        <h1 className="text-center font-serif text-3xl font-semibold">{negocio.nombre}</h1>
        <p className="mb-6 mt-1 text-center text-gris">Entrá para cargar tus velas</p>
        <FormLogin />
      </div>
    </main>
  )
}

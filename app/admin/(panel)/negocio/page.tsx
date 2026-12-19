import { getNegocio } from '@/lib/datos'
import { FormNegocio } from './FormNegocio'
import { FormPassword } from './FormPassword'

export default async function MisDatos() {
  const negocio = await getNegocio()
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl font-semibold">Mis datos</h1>
      <FormNegocio negocio={negocio} />
      <FormPassword />
    </div>
  )
}

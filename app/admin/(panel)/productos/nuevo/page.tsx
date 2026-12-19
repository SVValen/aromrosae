import Link from 'next/link'
import { getSugerencias } from '@/lib/categorias'
import { FormProducto } from '../../_componentes/FormProducto'

export default async function NuevoProducto() {
  const { categorias, aromas } = await getSugerencias()
  return (
    <div className="space-y-5">
      <Link href="/admin" className="text-gris hover:text-rosa">← Volver</Link>
      <h1 className="font-serif text-3xl font-semibold">Agregar vela</h1>
      <FormProducto categorias={categorias} todosLosAromas={aromas} />
    </div>
  )
}

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createServiceClient } from '@/lib/supabase'
import { CAMPOS_PRODUCTO } from '@/lib/datos'
import { getSugerencias } from '@/lib/categorias'
import type { Producto } from '@/lib/types'
import { FormProducto } from '../../_componentes/FormProducto'

export default async function EditarProducto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound()
  const [{ data }, { categorias, aromas }] = await Promise.all([
    createServiceClient().from('productos').select(CAMPOS_PRODUCTO).eq('id', id).maybeSingle(),
    getSugerencias(),
  ])
  if (!data) notFound()
  const producto = data as Producto

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Link href="/admin" className="text-gris hover:text-rosa">← Volver</Link>
        {producto.activo && (
          <Link href={`/producto/${producto.id}`} target="_blank" className="text-sm text-rosa underline">Ver en el catálogo ↗</Link>
        )}
      </div>
      <h1 className="font-serif text-3xl font-semibold">Editar vela</h1>
      <FormProducto producto={producto} categorias={categorias} todosLosAromas={aromas} />
    </div>
  )
}

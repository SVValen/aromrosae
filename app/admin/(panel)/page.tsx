import Link from 'next/link'
import { createServiceClient } from '@/lib/supabase'
import { CAMPOS_PRODUCTO, getBaseUrl, getNegocio } from '@/lib/datos'
import { waCompartirCatalogo } from '@/lib/whatsapp'
import { IconoWhatsApp } from '@/app/(catalogo)/_componentes/IconoWhatsApp'
import type { Producto } from '@/lib/types'
import { ListaProductos } from './_componentes/ListaProductos'

export default async function AdminInicio() {
  const [{ data }, negocio] = await Promise.all([
    createServiceClient().from('productos').select(CAMPOS_PRODUCTO).order('creado_en', { ascending: false }),
    getNegocio(),
  ])
  const productos = (data as Producto[]) ?? []

  return (
    <div className="space-y-6">
      {!negocio.whatsapp && (
        <Link href="/admin/negocio" className="block rounded-2xl bg-rosa-suave p-4 text-rosa-oscuro">
          <strong>Falta tu número de WhatsApp.</strong> Cargalo en “Mis datos” para que la gente te pueda pedir. →
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl font-semibold">Tus velas</h1>
          <p className="text-gris">
            {productos.length} {productos.length === 1 ? 'vela' : 'velas'} ·{' '}
            {productos.reduce((a, p) => a + p.stock, 0)} unidades en stock
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/admin/productos/nuevo" className="boton boton-rosa w-full text-xl sm:w-auto">＋ Agregar vela nueva</Link>
          <a
            href={waCompartirCatalogo(negocio.nombre, getBaseUrl())}
            target="_blank"
            rel="noopener noreferrer"
            className="boton boton-wa w-full text-xl sm:w-auto"
          >
            <IconoWhatsApp className="h-6 w-6" /> Compartir catálogo
          </a>
        </div>
      </div>
      <ListaProductos productosIniciales={productos} />
    </div>
  )
}

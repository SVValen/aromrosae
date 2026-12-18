'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Producto } from '@/lib/types'
import { formatoPrecio } from '@/lib/formato'

export function ListaProductos({ productosIniciales }: { productosIniciales: Producto[] }) {
  const [productos, setProductos] = useState(productosIniciales)
  const [error, setError] = useState('')

  async function guardar(id: string, cambios: Partial<Producto>) {
    const anterior = productos
    setProductos(ps => ps.map(p => (p.id === id ? { ...p, ...cambios } : p)))
    setError('')
    const res = await fetch(`/api/admin/productos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cambios),
    })
    if (!res.ok) {
      setProductos(anterior)
      setError('No se pudo guardar el cambio. Probá de nuevo.')
    }
  }

  if (productos.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-arena bg-white p-10 text-center">
        <p className="text-5xl">🕯️</p>
        <p className="mt-3 text-lg">Todavía no cargaste ninguna vela.</p>
        <Link href="/admin/productos/nuevo" className="boton boton-rosa mt-5">Agregar la primera</Link>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {error && <p className="rounded-xl bg-rosa-suave px-4 py-3 text-rosa-oscuro">{error}</p>}
      <ul className="space-y-3">
        {productos.map(p => (
          <li key={p.id} className={`flex flex-wrap items-center gap-4 rounded-2xl bg-white p-3 shadow-sm ${p.activo ? '' : 'opacity-60'}`}>
            <Link href={`/admin/productos/${p.id}`} className="flex min-w-0 flex-1 items-center gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-arena">
                {p.fotos_urls[0] ? (
                  <img src={p.fotos_urls[0]} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-3xl">🕯️</div>
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold">{p.nombre}</p>
                <p className="text-gris">{formatoPrecio(p.precio)}</p>
                {!p.activo && <p className="text-sm font-semibold text-gris">Oculta en el catálogo</p>}
                <p className="text-sm text-rosa underline">Editar</p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <div className="text-center">
                <p className="text-xs uppercase tracking-wide text-gris">Stock</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => guardar(p.id, { stock: Math.max(0, p.stock - 1) })}
                    disabled={p.stock === 0}
                    className="h-11 w-11 rounded-full border border-arena bg-crema text-2xl disabled:opacity-40"
                    aria-label={`Restar uno a ${p.nombre}`}
                  >
                    −
                  </button>
                  <span className={`w-8 text-center text-xl font-bold ${p.stock === 0 ? 'text-rosa' : ''}`}>{p.stock}</span>
                  <button
                    onClick={() => guardar(p.id, { stock: p.stock + 1 })}
                    className="h-11 w-11 rounded-full border border-arena bg-crema text-2xl"
                    aria-label={`Sumar uno a ${p.nombre}`}
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={() => guardar(p.id, { activo: !p.activo })}
                className="rounded-full border border-arena px-3 py-2 text-sm font-semibold hover:border-rosa"
              >
                {p.activo ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

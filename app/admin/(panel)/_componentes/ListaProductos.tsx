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
        <p className="text-6xl">🕯️</p>
        <p className="mt-3 text-xl">Todavía no cargaste ninguna vela.</p>
        <Link href="/admin/productos/nuevo" className="boton boton-rosa mt-6">Agregar la primera</Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {error && <p className="rounded-2xl bg-rosa-suave px-4 py-3 text-rosa-oscuro">{error}</p>}
      <ul className="space-y-4">
        {productos.map(p => (
          <li key={p.id} className={`overflow-hidden rounded-3xl bg-white shadow-sm ${p.activo ? '' : 'opacity-70'}`}>
            {/* Arriba: foto + nombre y precio, sin nada al lado que los tape */}
            <Link href={`/admin/productos/${p.id}`} className="flex items-center gap-4 p-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-arena">
                {p.fotos_urls[0] ? (
                  <img src={p.fotos_urls[0]} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-4xl">🕯️</div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xl font-bold leading-snug break-words">{p.nombre}</p>
                <p className="text-lg text-gris">{formatoPrecio(p.precio)}</p>
                {!p.activo && <p className="text-base font-semibold text-rosa-oscuro">Oculta en el catálogo</p>}
              </div>
            </Link>

            {/* Abajo: stock, editar y ocultar */}
            <div className="space-y-3 border-t border-arena bg-crema/60 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-lg font-semibold text-gris">Stock</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => guardar(p.id, { stock: Math.max(0, p.stock - 1) })}
                    disabled={p.stock === 0}
                    className="h-14 w-14 rounded-full border-2 border-arena bg-white text-3xl font-bold disabled:opacity-40"
                    aria-label={`Restar uno a ${p.nombre}`}
                  >
                    −
                  </button>
                  <span className={`min-w-12 text-center text-3xl font-bold ${p.stock === 0 ? 'text-rosa' : ''}`}>{p.stock}</span>
                  <button
                    onClick={() => guardar(p.id, { stock: p.stock + 1 })}
                    className="h-14 w-14 rounded-full border-2 border-arena bg-white text-3xl font-bold"
                    aria-label={`Sumar uno a ${p.nombre}`}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/admin/productos/${p.id}`}
                  className="rounded-full border-2 border-rosa bg-white px-4 py-3 text-center text-base font-semibold text-rosa"
                >
                  ✏️ Editar
                </Link>
                <button
                  onClick={() => guardar(p.id, { activo: !p.activo })}
                  className="rounded-full border-2 border-arena bg-white px-4 py-3 text-base font-semibold hover:border-rosa"
                >
                  {p.activo ? '🙈 Ocultar' : '👁️ Mostrar'}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

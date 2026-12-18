'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Producto } from '@/lib/types'
import { formatoPrecio } from '@/lib/formato'

function normalizar(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function Catalogo({ productos }: { productos: Producto[] }) {
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState<string | null>(null)

  const categorias = useMemo(
    () => Array.from(new Set(productos.map(p => p.categoria).filter((c): c is string => !!c))).sort(),
    [productos],
  )

  const visibles = productos.filter(p => {
    if (categoria && p.categoria !== categoria) return false
    if (!busqueda) return true
    const q = normalizar(busqueda)
    return [p.nombre, p.descripcion ?? '', ...p.aromas].some(t => normalizar(t).includes(q))
  })

  if (productos.length === 0) {
    return <p className="py-16 text-center text-lg text-gris">Muy pronto vas a ver acá todas nuestras velas. 🕯️</p>
  }

  return (
    <div>
      <div className="mb-6 space-y-4">
        <input
          type="search"
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre o aroma…"
          className="campo mx-auto block max-w-md rounded-full"
        />
        {categorias.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {[null, ...categorias].map(c => (
              <button
                key={c ?? 'todas'}
                onClick={() => setCategoria(c)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  categoria === c ? 'bg-rosa text-white' : 'border border-arena bg-white text-cacao hover:border-rosa'
                }`}
              >
                {c ?? 'Todas'}
              </button>
            ))}
          </div>
        )}
      </div>

      {visibles.length === 0 ? (
        <p className="py-12 text-center text-gris">No encontramos velas con esa búsqueda.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map(p => (
            <li key={p.id}>
              <Link href={`/producto/${p.id}`} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-arena">
                  {p.fotos_urls[0] ? (
                    <img
                      src={p.fotos_urls[0]}
                      alt={p.nombre}
                      loading="lazy"
                      className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${p.stock === 0 ? 'opacity-60 grayscale-[40%]' : ''}`}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl">🕯️</div>
                  )}
                  {p.stock === 0 ? (
                    <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gris">Sin stock</span>
                  ) : p.destacado ? (
                    <span className="absolute left-2 top-2 rounded-full bg-rosa px-2.5 py-1 text-xs font-semibold text-white">Destacada</span>
                  ) : null}
                </div>
                <div className="mt-2 px-1">
                  <p className="font-semibold leading-tight">{p.nombre}</p>
                  <p className="text-rosa">{formatoPrecio(p.precio)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

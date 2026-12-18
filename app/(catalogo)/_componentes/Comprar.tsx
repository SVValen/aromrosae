'use client'

import { useState } from 'react'
import type { Producto } from '@/lib/types'
import { waProducto } from '@/lib/whatsapp'
import { usePedido } from './PedidoProvider'
import { IconoWhatsApp } from './IconoWhatsApp'

export function Comprar({ producto: p }: { producto: Producto }) {
  const { negocio, agregar } = usePedido()
  const [aroma, setAroma] = useState<string | null>(p.aromas.length === 1 ? p.aromas[0] : null)
  const [cantidad, setCantidad] = useState(1)
  const sinStock = p.stock === 0
  const maximo = Math.max(1, p.stock)

  const urlWa = waProducto({
    whatsapp: negocio.whatsapp,
    tienda: negocio.nombre,
    nombre: p.nombre,
    precio: p.precio,
    aroma,
    cantidad,
    sinStock,
    url: typeof window !== 'undefined' ? window.location.href : undefined,
  })

  return (
    <div className="mt-6 space-y-5">
      {p.aromas.length > 0 && (
        <div>
          <p className="mb-2 font-semibold">Elegí el aroma</p>
          <div className="flex flex-wrap gap-2">
            {p.aromas.map(a => (
              <button
                key={a}
                onClick={() => setAroma(aroma === a ? null : a)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  aroma === a ? 'bg-rosa text-white' : 'border border-arena bg-white hover:border-rosa'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      )}

      {!sinStock && (
        <div className="flex items-center gap-3">
          <p className="font-semibold">Cantidad</p>
          <button onClick={() => setCantidad(c => Math.max(1, c - 1))} className="h-10 w-10 rounded-full border border-arena bg-white text-xl" aria-label="Menos">−</button>
          <span className="w-6 text-center text-lg font-semibold">{cantidad}</span>
          <button onClick={() => setCantidad(c => Math.min(maximo, c + 1))} className="h-10 w-10 rounded-full border border-arena bg-white text-xl" aria-label="Más">+</button>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        {urlWa && (
          <a href={urlWa} target="_blank" rel="noopener noreferrer" className="boton boton-wa flex-1">
            <IconoWhatsApp /> {sinStock ? 'Consultar por WhatsApp' : 'Pedir por WhatsApp'}
          </a>
        )}
        {!sinStock && (
          <button
            className="boton boton-borde flex-1"
            onClick={() =>
              agregar({ productoId: p.id, nombre: p.nombre, precio: p.precio, aroma, cantidad, foto: p.fotos_urls[0] ?? null })
            }
          >
            Agregar a mi pedido
          </button>
        )}
      </div>
      <p className="text-sm text-gris">
        No hace falta pagar acá: te comunicás por WhatsApp y coordinamos el pago y la entrega.
      </p>
    </div>
  )
}

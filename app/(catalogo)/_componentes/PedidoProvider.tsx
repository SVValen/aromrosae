'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ItemPedido, Negocio } from '@/lib/types'
import { waPedido } from '@/lib/whatsapp'
import { formatoPrecio } from '@/lib/formato'
import { IconoWhatsApp } from './IconoWhatsApp'

interface Ctx {
  negocio: Negocio
  items: ItemPedido[]
  agregar: (item: ItemPedido) => void
  abrir: () => void
}

const PedidoContext = createContext<Ctx | null>(null)
const CLAVE = 'aroma-rosae-pedido'

export function usePedido() {
  const ctx = useContext(PedidoContext)
  if (!ctx) throw new Error('usePedido fuera de PedidoProvider')
  return ctx
}

export function PedidoProvider({ negocio, children }: { negocio: Negocio; children: React.ReactNode }) {
  const [items, setItems] = useState<ItemPedido[]>([])
  const [abierto, setAbierto] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)
  const cargado = useRef(false)

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hidratar desde localStorage una sola vez
      if (guardado) setItems(JSON.parse(guardado))
    } catch {}
    cargado.current = true
  }, [])

  useEffect(() => {
    if (cargado.current) localStorage.setItem(CLAVE, JSON.stringify(items))
  }, [items])

  function agregar(nuevo: ItemPedido) {
    setItems(prev => {
      const i = prev.findIndex(p => p.productoId === nuevo.productoId && p.aroma === nuevo.aroma)
      if (i === -1) return [...prev, nuevo]
      const copia = [...prev]
      copia[i] = { ...copia[i], cantidad: copia[i].cantidad + nuevo.cantidad }
      return copia
    })
    setAviso(`Agregaste ${nuevo.nombre} a tu pedido`)
    setTimeout(() => setAviso(null), 2500)
  }

  function cambiarCantidad(idx: number, delta: number) {
    setItems(prev =>
      prev.flatMap((it, i) => (i !== idx ? [it] : it.cantidad + delta <= 0 ? [] : [{ ...it, cantidad: it.cantidad + delta }])),
    )
  }

  const total = items.reduce((acc, i) => acc + (i.precio ?? 0) * i.cantidad, 0)
  const unidades = items.reduce((acc, i) => acc + i.cantidad, 0)
  const urlWa = waPedido({ whatsapp: negocio.whatsapp, tienda: negocio.nombre, items })

  return (
    <PedidoContext.Provider value={{ negocio, items, agregar, abrir: () => setAbierto(true) }}>
      {children}

      {unidades > 0 && !abierto && (
        <button
          onClick={() => setAbierto(true)}
          className="boton boton-rosa fixed bottom-5 right-5 z-30 shadow-lg shadow-rosa/30"
        >
          Ver mi pedido
          <span className="rounded-full bg-white px-2 py-0.5 text-sm font-bold text-rosa">{unidades}</span>
        </button>
      )}

      {aviso && (
        <div className="fixed inset-x-0 top-4 z-50 mx-auto w-fit max-w-[90vw] rounded-full bg-cacao px-5 py-2.5 text-sm text-white shadow-lg">
          {aviso}
        </div>
      )}

      {abierto && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/40" onClick={() => setAbierto(false)}>
          <aside
            className="flex h-full w-full max-w-md flex-col bg-crema shadow-2xl"
            onClick={e => e.stopPropagation()}
            aria-label="Tu pedido"
          >
            <div className="flex items-center justify-between border-b border-arena px-5 py-4">
              <h2 className="font-serif text-2xl font-semibold">Tu pedido</h2>
              <button onClick={() => setAbierto(false)} className="rounded-full p-2 text-2xl leading-none hover:bg-arena" aria-label="Cerrar">
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <p className="py-10 text-center text-gris">Todavía no agregaste velas a tu pedido.</p>
              ) : (
                <ul className="space-y-4">
                  {items.map((it, idx) => (
                    <li key={`${it.productoId}-${it.aroma}`} className="flex gap-3">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-arena">
                        {it.foto && <img src={it.foto} alt="" className="h-full w-full object-cover" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-tight">{it.nombre}</p>
                        {it.aroma && <p className="text-sm text-gris">Aroma: {it.aroma}</p>}
                        <p className="text-sm text-gris">{formatoPrecio(it.precio)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => cambiarCantidad(idx, -1)} className="h-8 w-8 rounded-full border border-arena bg-white" aria-label="Quitar uno">−</button>
                        <span className="w-5 text-center font-semibold">{it.cantidad}</span>
                        <button onClick={() => cambiarCantidad(idx, 1)} className="h-8 w-8 rounded-full border border-arena bg-white" aria-label="Agregar uno">+</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-arena px-5 py-4">
                {items.every(i => i.precio !== null) && (
                  <div className="flex justify-between text-lg">
                    <span>Total</span>
                    <span className="font-bold">{formatoPrecio(total)}</span>
                  </div>
                )}
                {urlWa ? (
                  <a href={urlWa} target="_blank" rel="noopener noreferrer" className="boton boton-wa w-full" onClick={() => setItems([])}>
                    <IconoWhatsApp /> Enviar pedido por WhatsApp
                  </a>
                ) : (
                  <p className="text-center text-sm text-gris">Pronto vas a poder pedir por WhatsApp.</p>
                )}
                <button onClick={() => setItems([])} className="w-full text-sm text-gris underline">
                  Vaciar pedido
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </PedidoContext.Provider>
  )
}

'use client'

import { useState } from 'react'

export function Galeria({ fotos, nombre }: { fotos: string[]; nombre: string }) {
  const [actual, setActual] = useState(0)
  if (fotos.length === 0) {
    return <div className="flex aspect-square items-center justify-center rounded-3xl bg-arena text-7xl">🕯️</div>
  }
  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-3xl bg-arena">
        <img src={fotos[actual]} alt={nombre} className="h-full w-full object-cover" />
      </div>
      {fotos.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {fotos.map((f, i) => (
            <button
              key={f}
              onClick={() => setActual(i)}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${i === actual ? 'border-rosa' : 'border-transparent'}`}
              aria-label={`Foto ${i + 1}`}
            >
              <img src={f} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

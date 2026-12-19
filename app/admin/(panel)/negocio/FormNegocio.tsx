'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Negocio } from '@/lib/types'
import { subirFoto } from '@/lib/subirFoto'

export function FormNegocio({ negocio }: { negocio: Negocio }) {
  const router = useRouter()
  const inputLogo = useRef<HTMLInputElement>(null)
  const [datos, setDatos] = useState({
    nombre: negocio.nombre,
    descripcion: negocio.descripcion ?? '',
    whatsapp: negocio.whatsapp ?? '',
    instagram: negocio.instagram ?? '',
    logo_url: negocio.logo_url ?? '',
  })
  const [estado, setEstado] = useState<'' | 'guardando' | 'ok' | 'subiendo'>('')
  const [error, setError] = useState('')

  const cambiar = (campo: keyof typeof datos) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDatos(d => ({ ...d, [campo]: e.target.value }))

  async function elegirLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0]
    e.target.value = ''
    if (!archivo) return
    setEstado('subiendo')
    try {
      const url = await subirFoto(archivo, 'negocio')
      setDatos(d => ({ ...d, logo_url: url }))
      setEstado('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo subir el logo')
      setEstado('')
    }
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault()
    setEstado('guardando')
    setError('')
    const res = await fetch('/api/admin/negocio', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
    if (res.ok) {
      setEstado('ok')
      router.refresh()
    } else {
      setError((await res.json().catch(() => ({}))).error ?? 'No se pudo guardar')
      setEstado('')
    }
  }

  return (
    <form onSubmit={guardar} className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 overflow-hidden rounded-full bg-rosa-suave">
          {datos.logo_url && <img src={datos.logo_url} alt="Logo" className="h-full w-full object-cover" />}
        </div>
        <button type="button" onClick={() => inputLogo.current?.click()} className="boton boton-borde" disabled={estado === 'subiendo'}>
          {estado === 'subiendo' ? 'Subiendo…' : datos.logo_url ? 'Cambiar logo' : 'Subir logo'}
        </button>
        <input ref={inputLogo} type="file" accept="image/*" className="hidden" onChange={elegirLogo} />
      </div>
      <label className="block">
        <span className="mb-1 block font-semibold">Nombre del emprendimiento</span>
        <input className="campo" value={datos.nombre} onChange={cambiar('nombre')} required />
      </label>
      <label className="block">
        <span className="mb-1 block font-semibold">Frase de presentación</span>
        <textarea className="campo" value={datos.descripcion} onChange={cambiar('descripcion')} placeholder="Ej: Velas artesanales de soja hechas a mano" />
      </label>
      <label className="block">
        <span className="mb-1 block font-semibold">Número de WhatsApp</span>
        <input className="campo" inputMode="tel" value={datos.whatsapp} onChange={cambiar('whatsapp')} placeholder="5493511234567" />
        <span className="mt-1 block text-sm text-gris">Con código de país y área, sin el 0 ni el 15. Ej: 54 9 351 1234567</span>
      </label>
      <label className="block">
        <span className="mb-1 block font-semibold">Instagram (opcional)</span>
        <input className="campo" value={datos.instagram} onChange={cambiar('instagram')} placeholder="aromarosae" />
        <span className="mt-1 block text-sm text-gris">Podés poner el usuario o pegar el link de tu perfil.</span>
      </label>
      {error && <p className="rounded-xl bg-rosa-suave px-4 py-3 text-rosa-oscuro">{error}</p>}
      <div className="flex items-center gap-3">
        <button className="boton boton-rosa" disabled={estado === 'guardando' || estado === 'subiendo'}>
          {estado === 'guardando' ? 'Guardando…' : 'Guardar'}
        </button>
        {estado === 'ok' && <span className="font-semibold text-wa">¡Guardado!</span>}
      </div>
    </form>
  )
}

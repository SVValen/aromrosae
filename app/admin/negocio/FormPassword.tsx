'use client'

import { useState } from 'react'

export function FormPassword() {
  const [actual, setActual] = useState('')
  const [nueva, setNueva] = useState('')
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null)

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/admin/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actual, nueva }),
    })
    if (res.ok) {
      setMensaje({ ok: true, texto: '¡Contraseña cambiada!' })
      setActual('')
      setNueva('')
    } else {
      setMensaje({ ok: false, texto: (await res.json().catch(() => ({}))).error ?? 'No se pudo cambiar' })
    }
  }

  return (
    <form onSubmit={enviar} className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Cambiar contraseña</h2>
      <input className="campo" type="password" placeholder="Contraseña actual" value={actual} onChange={e => setActual(e.target.value)} autoComplete="current-password" required />
      <input className="campo" type="password" placeholder="Contraseña nueva (mínimo 6)" value={nueva} onChange={e => setNueva(e.target.value)} autoComplete="new-password" minLength={6} required />
      {mensaje && <p className={mensaje.ok ? 'font-semibold text-wa' : 'rounded-xl bg-rosa-suave px-4 py-3 text-rosa-oscuro'}>{mensaje.texto}</p>}
      <button className="boton boton-borde">Cambiar</button>
    </form>
  )
}

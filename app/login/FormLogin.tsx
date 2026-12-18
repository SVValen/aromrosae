'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function FormLogin() {
  const router = useRouter()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setCargando(true)
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, password }),
    })
    if (res.ok) {
      router.replace('/admin')
      router.refresh()
    } else {
      setError((await res.json().catch(() => ({}))).error ?? 'No se pudo entrar')
      setCargando(false)
    }
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      <label className="block">
        <span className="mb-1 block font-semibold">Usuario</span>
        <input className="campo" value={usuario} onChange={e => setUsuario(e.target.value)} autoCapitalize="none" autoComplete="username" required />
      </label>
      <label className="block">
        <span className="mb-1 block font-semibold">Contraseña</span>
        <input className="campo" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      {error && <p className="rounded-xl bg-rosa-suave px-3 py-2 text-sm text-rosa-oscuro">{error}</p>}
      <button className="boton boton-rosa w-full" disabled={cargando}>{cargando ? 'Entrando…' : 'Entrar'}</button>
    </form>
  )
}

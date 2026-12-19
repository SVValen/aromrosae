'use client'

import { useRouter } from 'next/navigation'

export function BotonSalir() {
  const router = useRouter()
  return (
    <button
      className="rounded-full border border-arena px-4 py-2 text-base font-semibold text-gris hover:bg-arena"
      onClick={async () => {
        await fetch('/api/auth/logout', { method: 'POST' })
        router.replace('/admin/ingresar')
        router.refresh()
      }}
    >
      Salir
    </button>
  )
}

'use client'

import { useRouter } from 'next/navigation'

export function BotonSalir() {
  const router = useRouter()
  return (
    <button
      className="rounded-full px-3 py-2 text-gris hover:bg-arena"
      onClick={async () => {
        await fetch('/api/auth/logout', { method: 'POST' })
        router.replace('/login')
        router.refresh()
      }}
    >
      Salir
    </button>
  )
}

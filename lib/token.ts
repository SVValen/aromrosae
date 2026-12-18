import { jwtVerify } from 'jose'

export const COOKIE_SESION = 'sesion'

export interface Sesion {
  userId: string
  nombre: string
}

export function secreto() {
  const s = process.env.AUTH_SECRET
  if (!s) throw new Error('AUTH_SECRET no definido')
  return new TextEncoder().encode(s)
}

export async function verificarToken(token: string | undefined): Promise<Sesion | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secreto())
    return { userId: String(payload.userId), nombre: String(payload.nombre) }
  } catch {
    return null
  }
}

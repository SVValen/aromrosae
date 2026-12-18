import { SignJWT } from 'jose'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { COOKIE_SESION, secreto, verificarToken, type Sesion } from './token'

export type { Sesion }

const DURACION_SEG = 30 * 24 * 60 * 60 // 30 días: la abuela no tiene que loguearse seguido

export async function crearSesion(sesion: Sesion) {
  const token = await new SignJWT({ ...sesion })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(`${DURACION_SEG}s`)
    .sign(secreto())
  const jar = await cookies()
  jar.set(COOKIE_SESION, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: DURACION_SEG,
    path: '/',
  })
}

export async function cerrarSesion() {
  const jar = await cookies()
  jar.delete(COOKIE_SESION)
}

export async function obtenerSesion(): Promise<Sesion | null> {
  const jar = await cookies()
  return verificarToken(jar.get(COOKIE_SESION)?.value)
}

// Para los route handlers del admin: además del proxy, cada handler vuelve a validar la sesión.
export async function exigirSesion(): Promise<Sesion | NextResponse> {
  const sesion = await obtenerSesion()
  if (!sesion) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  return sesion
}

export const hashear = (pass: string) => bcrypt.hash(pass, 10)
export const comparar = (pass: string, hash: string) => bcrypt.compare(pass, hash)

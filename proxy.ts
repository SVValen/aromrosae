import { NextRequest, NextResponse } from 'next/server'
import { COOKIE_SESION, verificarToken } from '@/lib/token'

// Solo /admin y /api/admin requieren sesión. El catálogo es público.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/admin/ingresar') return NextResponse.next()
  const sesion = await verificarToken(request.cookies.get(COOKIE_SESION)?.value)
  if (sesion) return NextResponse.next()

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }
  return NextResponse.redirect(new URL('/admin/ingresar', request.url))
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}

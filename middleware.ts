import { NextRequest, NextResponse } from 'next/server'

const PUBLIC = ['/login', '/api/auth', '/api/telegram', '/api/tienda', '/tienda']

function getSecret() {
  return process.env.AUTH_SECRET || ''
}

function base64UrlToUint8Array(value: string) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

async function verifyJwtHs256(token: string, secret: string) {
  const parts = token.split('.')
  if (parts.length !== 3) return false

  const [headerB64, payloadB64, signatureB64] = parts
  const headerJson = new TextDecoder().decode(base64UrlToUint8Array(headerB64))

  try {
    const header = JSON.parse(headerJson)
    if (header.alg !== 'HS256') return false
  } catch {
    return false
  }

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  )

  return crypto.subtle.verify(
    'HMAC',
    key,
    base64UrlToUint8Array(signatureB64),
    new TextEncoder().encode(`${headerB64}.${payloadB64}`)
  )
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (PUBLIC.some(p => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/tienda', request.url))
  }

  if (pathname.startsWith('/_next') || pathname.startsWith('/favicon') || pathname.startsWith('/icon')) {
    return NextResponse.next()
  }

  const token = request.cookies.get('session')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    const secret = getSecret()
    if (!secret) throw new Error('AUTH_SECRET no definido')
    const valid = await verifyJwtHs256(token, secret)
    if (!valid) throw new Error('Token inválido')
    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

import { createHmac, timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'

const GATE_COOKIE = 'hawkeye_gate'

const safeEqual = (a: string, b: string): boolean => {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

const expectedToken = (gateKey: string): string =>
  createHmac('sha256', gateKey).update('hawkeye-gate-v1').digest('hex')

export function proxy(request: NextRequest) {
  const gateKey = process.env.ADMIN_GATE_KEY?.trim()
  if (!gateKey) return NextResponse.next()

  const token = expectedToken(gateKey)
  const cookie = request.cookies.get(GATE_COOKIE)?.value
  if (cookie && safeEqual(cookie, token)) {
    return NextResponse.next()
  }

  const providedKey = request.nextUrl.searchParams.get('key')
  if (providedKey && safeEqual(providedKey, gateKey)) {
    const cleanUrl = request.nextUrl.clone()
    cleanUrl.searchParams.delete('key')
    const res = NextResponse.redirect(cleanUrl)
    res.cookies.set(GATE_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/hawkeye',
      maxAge: 60 * 60 * 24 * 30,
    })
    return res
  }

  return NextResponse.rewrite(new URL('/404', request.url))
}

export const config = {
  matcher: ['/hawkeye', '/hawkeye/:path*'],
}

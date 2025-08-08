import { NextResponse } from 'next/server'

export function middleware(request) {
  // Only apply to CSP nonce test routes
  if (request.nextUrl.pathname.startsWith('/csp-nonce')) {
    const response = NextResponse.next()
    const nonce = 'test-nonce'
    response.headers.set('x-nonce', nonce)
    response.headers.set(
      'Content-Security-Policy',
      `default-src 'self'; script-src 'self' 'nonce-${nonce}'; style-src 'self' 'unsafe-inline'`
    )
    return response
  }
}

export const config = {
  matcher: '/csp-nonce/:path*',
}

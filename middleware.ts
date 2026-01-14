// middleware.ts - ใช้วิธีนี้แทน
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Always allow API routes
  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Check auth token จาก cookie
  // Cookie name depends on environment: next-auth.session-token (dev) or __Secure-next-auth.session-token (prod)
  const token = request.cookies.get('next-auth.session-token') ||
                request.cookies.get('__Secure-next-auth.session-token')

  // Redirect logged-in users from root to /main
  if (pathname === '/' && token) {
    return NextResponse.redirect(new URL('/main', request.url))
  }

  // Redirect logged-in users from login/register to /main
  if ((pathname === '/login' || pathname === '/register') && token) {
    return NextResponse.redirect(new URL('/main', request.url))
  }

  // Redirect non-logged-in users from protected routes to login
  if (!token && !pathname.startsWith('/login') && !pathname.startsWith('/register') && pathname !== '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
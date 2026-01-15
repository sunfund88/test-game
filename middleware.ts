// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const token = request.cookies.get('next-auth.session-token') ||
                request.cookies.get('__Secure-next-auth.session-token')

  // ✅ 1. อนุญาตเฉพาะ API ของ NextAuth, API meta และหน้า Error
  if (pathname.startsWith('/api/auth') || pathname.startsWith('/api/meta') || pathname.startsWith('/auth/error')) {
    return NextResponse.next()
  }

  // ✅ 2. กรณีพิเศษที่คุณถาม: ถ้าโดนดีดไปหน้า /login แต่มี error ให้ชิงส่งไป /settings
  if (pathname === '/login' && token && searchParams.has('error')) {
    const error = searchParams.get('error')
    const redirectUrl = new URL('/settings', request.url)
    redirectUrl.searchParams.set('error', error as string)
    return NextResponse.redirect(redirectUrl)
  }

  // 3. กฎเดิมของคุณ: กันคนล็อกอินแล้วเข้าหน้า Login/Register
  if ((pathname === '/' || pathname === '/login' || pathname === '/register') && token) {
    // ถ้าไม่มี error parameter ถึงจะดีดไป /main
    if (!searchParams.has('error')) {
      return NextResponse.redirect(new URL('/main', request.url))
    }
  }

  // 4. ปกป้อง API อื่นๆ และหน้าอื่นๆ (ถ้าไม่มี Token ให้ดีดไป Login)
  if (!token && !pathname.startsWith('/login') && !pathname.startsWith('/register') && pathname !== '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
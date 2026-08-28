import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyAdminSessionToken, ADMIN_COOKIE_NAME } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const isDev = process.env.NODE_ENV === 'development'

  // 1. Admin Route Protection
  const isAdminRoute = pathname.startsWith('/admin')
  const isLoginPage = pathname === '/admin/login'
  const isAuthApi = pathname.startsWith('/api/admin/auth')

  if (isAdminRoute && !isAuthApi) {
    const sessionCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value
    const session = await verifyAdminSessionToken(sessionCookie)

    // Unauthenticated user trying to access protected admin page
    if (!isLoginPage && !session) {
      const redirectUrl = new URL('/admin/login', request.url)
      const target = pathname + search
      if (target !== '/admin') {
        redirectUrl.searchParams.set('redirect', target)
      }
      return NextResponse.redirect(redirectUrl)
    }

    // Authenticated user trying to access /admin/login
    if (isLoginPage && session) {
      const redirectParam = request.nextUrl.searchParams.get('redirect')
      const dest = redirectParam && redirectParam.startsWith('/admin') ? redirectParam : '/admin'
      return NextResponse.redirect(new URL(dest, request.url))
    }
  }

  // 1.1 Patient Portal Route Protection
  const isPortalRoute = pathname.startsWith('/portal')
  const isPortalPublic = pathname === '/portal/login' || pathname === '/portal/signup' || pathname === '/portal/status'

  if (isPortalRoute && !isPortalPublic) {
    const patientSession = request.cookies.get('mediserve_patient_session')?.value
    if (!patientSession) {
      const redirectUrl = new URL('/portal/login', request.url)
      redirectUrl.searchParams.set('redirect', pathname + search)
      return NextResponse.redirect(redirectUrl)
    }
  }

  // 2. Security Headers & Proxy behavior
  const response = NextResponse.next()
  const headers = response.headers

  // HSTS
  headers.set(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains; preload'
  )

  // Prevent MIME type sniffing
  headers.set('X-Content-Type-Options', 'nosniff')

  // Prevent clickjacking
  headers.set('X-Frame-Options', 'DENY')

  // Referrer policy
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  // Permissions policy
  headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  )

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images/ (public images)
     * - robots.txt, sitemap.xml
     */
    '/((?!_next/static|_next/image|favicon|apple-touch-icon|android-chrome|site\\.webmanifest|logo\\.svg|robots\\.txt|images/).*)',
  ],
}

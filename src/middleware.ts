import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Admin routes protection
    if (path.startsWith('/admin')) {
      if (token?.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/unauthorized', req.url))
      }
    }

    // Portal routes - require authentication
    if (path.startsWith('/portal')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login?callbackUrl=' + path, req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname

        // Public routes
        if (
          path === '/' ||
          path.startsWith('/api/auth') ||
          path.startsWith('/login') ||
          path.startsWith('/register') ||
          path.startsWith('/unauthorized') ||
          path.startsWith('/_next') ||
          path.startsWith('/favicon')
        ) {
          return true
        }

        // Protected routes require token
        return !!token
      },
    },
  }
)

export const config = {
  matcher: [
    '/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
}
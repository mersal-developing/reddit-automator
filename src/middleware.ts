import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl
    const token = req.nextauth.token

    // Allow access to public routes
    if (
      pathname === '/' ||
      pathname.startsWith('/login') ||
      pathname.startsWith('/signup') ||
      pathname.startsWith('/api/auth/') ||
      pathname.startsWith('/_next/') ||
      pathname.startsWith('/favicon.ico')
    ) {
      return NextResponse.next()
    }

    // Redirect to signin if not authenticated
    if (!token) {
      const signInUrl = new URL('/login', req.url)
      signInUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(signInUrl)
    }

    // Check subscription tier for premium features
    const isPremium = token.subscriptionTier === 'PREMIUM' || token.subscriptionTier === 'ENTERPRISE'
    const isEnterprise = token.subscriptionTier === 'ENTERPRISE'

    // Premium routes
    const premiumRoutes = [
      '/dashboard/lead-gen',
      '/dashboard/analytics'
    ]

    // Enterprise routes
    const enterpriseRoutes = [
      '/dashboard/enterprise'
    ]

    // Check premium access
    if (premiumRoutes.some(route => pathname.startsWith(route)) && !isPremium) {
      return NextResponse.redirect(new URL('/dashboard/upgrade', req.url))
    }

    // Check enterprise access
    if (enterpriseRoutes.some(route => pathname.startsWith(route)) && !isEnterprise) {
      return NextResponse.redirect(new URL('/dashboard/upgrade', req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: () => {
        // This callback is called for every request
        // Return true if the user should have access to the route
        return true // We handle authorization in the main middleware function
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
import { NextResponse } from 'next/server';

export function middleware(req: Request) {
  const cookies = req.headers.get('cookie');
  const isLoggedIn = cookies?.includes('authjs.session-token');
  
  // Get the pathname from the URL
  const { pathname } = new URL(req.url);

  // Define protected and auth-only routes
  const protectedRoutes = ['/dashboard', '/settings'];
  const authOnlyRoutes = ['/', '/signin', '/signup'];

  // Check if current path is a protected route or starts with /dashboard
  const isProtectedRoute = protectedRoutes.some(route => pathname === route || pathname.startsWith('/dashboard'));
  const isAuthOnlyRoute = authOnlyRoutes.includes(pathname);

  if (isLoggedIn) {
    // Logged in users shouldn't access auth-only routes
    if (isAuthOnlyRoute) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
    return NextResponse.next();
  } else {
    // Non-logged in users can't access protected routes
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL('/signin', req.url));
    }
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/',
    '/signin',
    '/signup',
    '/dashboard/:path*',
    '/dashboard',
    '/settings',
    '/_next/data/:path*/dashboard/:path*.json'
  ]
};

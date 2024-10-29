import { NextResponse } from 'next/server'
import { auth } from '@/auth'
 
// List of public routes that don't require authentication
const publicRoutes = ['/', '/signin', '/signup']
// List of auth routes that are only accessible when NOT logged in
const authRoutes = ['/signin', '/signup']
 
export default async function middleware(request: Request) {
  const session = await auth()
 
  const { pathname } = new URL(request.url)
 
  // If user is logged in and tries to access auth routes (/signin, /signup)
  // redirect them to dashboard or home
  if (session && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
 
  // If user is NOT logged in and tries to access protected routes
  // redirect them to signin page
  if (!session && !publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }
 
  return NextResponse.next()
}
 
// Configure which routes to run middleware on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

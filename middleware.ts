// middleware.ts
import { auth } from "./auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Paths that require authentication
const protectedPaths = ['/dashboard', '/settings']
// Paths that are only for non-authenticated users
const authPaths = ['/', '/signin', '/signup']

export async function middleware(request: NextRequest) {
  const session = await auth()

  const path = request.nextUrl.pathname

  // If user is logged in and trying to access auth pages, redirect to dashboard
  if (session && authPaths.includes(path)) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // If user is not logged in and trying to access protected pages, redirect to signin
  if (!session && protectedPaths.includes(path)) {
    return NextResponse.redirect(new URL('/signin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * 1. /api (API routes)
     * 2. /_next (Next.js internals)
     * 3. /static (static files)
     * 4. /favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)"
  ],
}

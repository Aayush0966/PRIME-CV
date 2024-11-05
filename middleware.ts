// middleware.ts
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt"; // Make sure you have this package installed
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Get the pathname of the request
  const { pathname } = req.nextUrl;

  // If the user is authenticated (token exists)
  if (token !== null) {
    // Allow access to dashboard and settings
    if (pathname === "/" || pathname === "/signin" || pathname === "/signup") {
      return NextResponse.redirect(new URL("/dashboard", req.url)); // Redirect to dashboard
    }
  } else {
    // If not authenticated, allow access to landing page, signin, and signup
    if (pathname === "/dashboard" || pathname === "/settings") {
      return NextResponse.redirect(new URL("/", req.url)); // Redirect to landing page
    }
  }

  // Allow the request to continue for all other paths
  return NextResponse.next();
}

// Define the paths that the middleware should apply to
export const config = {
  matcher: [
    "/", // Landing page
    "/signin",
    "/signup",
    "/dashboard",
    "/settings",
    // Add more routes as needed
  ],
};

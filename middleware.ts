import { NextResponse, type NextRequest } from 'next/server';

/**
 * Only account pages require a session. The CV editor, templates and PDF
 * export work for everyone, signed in or not.
 */
export function middleware(req: NextRequest) {
  const hasSession = /(^|;\s*)(__Secure-)?authjs\.session-token(\.\d+)?=/.test(req.headers.get('cookie') ?? '');
  if (!hasSession) {
    const url = new URL('/signin', req.url);
    url.searchParams.set('callbackUrl', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/settings/:path*'],
};

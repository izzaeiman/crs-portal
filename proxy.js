import { NextResponse } from 'next/server';
import { readSessionToken, SESSION_COOKIE } from '@/lib/session';

function contentSecurityPolicy(nonce) {
  const isDev = process.env.NODE_ENV === 'development';
  return [
    "default-src 'self'",
    // only scripts carrying this request's nonce (and what they load) may run: injected
    // <script> tags and inline event handlers such as onerror= are blocked
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ].join('; ');
}

export async function proxy(request) {
  // Only admins may open /admin (a first, coarse check: pages and APIs check again)
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const session = await readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
    if (session?.role !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // A fresh nonce for every request. Next.js reads it from the CSP request header
  // and adds it to its own scripts while rendering.
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = contentSecurityPolicy(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

export const config = {
  matcher: [
    {
      // every page, but not API routes, static files or prefetches
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};

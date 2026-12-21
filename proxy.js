import { NextResponse } from 'next/server';
import { readSessionToken, SESSION_COOKIE } from '@/lib/session';

// Only admins may open /admin
export async function proxy(request) {
  const session = await readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (session?.role !== 'admin') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};

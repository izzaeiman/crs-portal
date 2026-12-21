import { cookies } from 'next/headers';
import { SESSION_COOKIE } from '@/lib/session';

// POST /api/logout - clears the session cookie and goes back home
export async function POST(request) {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  return Response.redirect(new URL('/', request.url), 303);
}

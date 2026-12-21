import { cookies } from 'next/headers';
import { findUserByEmail, checkPassword, publicUser } from '@/lib/users';
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from '@/lib/session';

// POST /api/login  { email, password }
export async function POST(request) {
  const { email, password } = await request.json().catch(() => ({}));
  if (!email || !password) {
    return Response.json({ error: 'email and password are required' }, { status: 400 });
  }

  const user = findUserByEmail(email);
  if (!user || !checkPassword(user, password)) {
    return Response.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, await createSessionToken(user), sessionCookieOptions);
  return Response.json({ user: publicUser(user) });
}

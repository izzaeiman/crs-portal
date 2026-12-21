import { cookies } from 'next/headers';
import { findUserByEmail, checkPassword, publicUser } from '@/lib/users';
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from '@/lib/session';
import { rateLimit, clientIp } from '@/lib/rate-limit';

// POST /api/login  { email, password }
export async function POST(request) {
  // at most 5 attempts per minute per client IP: slows down password guessing
  const limit = rateLimit(`login:${clientIp(request)}`, { limit: 5, windowMs: 60_000 });
  if (!limit.ok) {
    return Response.json(
      { error: 'Too many login attempts. Try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    );
  }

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

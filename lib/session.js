// lib/session.js - signed session token kept in an httpOnly cookie
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'crs_session';
const MAX_AGE = 60 * 60 * 2; // 2 hours

const key = () => new TextEncoder().encode(process.env.SESSION_SECRET);

export async function createSessionToken(user) {
  return new SignJWT({ role: user.role, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key());
}

export async function readSessionToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ['HS256'] });
    return { id: payload.sub, role: payload.role, name: payload.name };
  } catch {
    return null;
  }
}

// For Server Components, Server Actions and Route Handlers
export async function getSession() {
  const store = await cookies();
  return readSessionToken(store.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: MAX_AGE,
};

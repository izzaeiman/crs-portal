// lib/auth.js - authorization checks used by Route Handlers and Server Components.
// proxy.js only gives a fast redirect for pages; every handler that returns or changes data
// checks again here, so a request that skips the proxy (or a missing matcher) is still refused.
import 'server-only';
import { getSession } from '@/lib/session';

export async function requireRole(...roles) {
  const session = await getSession();
  if (!session) {
    return { error: Response.json({ error: 'Not authenticated' }, { status: 401 }) };
  }
  if (!roles.includes(session.role)) {
    return { error: Response.json({ error: 'Forbidden' }, { status: 403 }) };
  }
  return { session };
}

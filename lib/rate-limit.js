// lib/rate-limit.js - fixed-window rate limiter kept in memory.
// Good enough for one server instance; with several instances (e.g. serverless) use a shared
// store such as Redis/Upstash or the platform's firewall rules instead.
const windows = new Map();

export function rateLimit(key, { limit = 5, windowMs = 60_000 } = {}) {
  const now = Date.now();
  const current = windows.get(key);
  if (!current || now >= current.resetAt) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  current.count += 1;
  if (current.count > limit) {
    return { ok: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }
  return { ok: true, remaining: limit - current.count };
}

export function clientIp(request) {
  // On Vercel x-forwarded-for is set by the platform; the first entry is the client
  return request.headers.get('x-forwarded-for')?.split(',')[0].trim()
    || request.headers.get('x-real-ip')
    || 'unknown';
}

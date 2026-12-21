# CRS Portal

A small Course Registration System portal built with Next.js (App Router), used for
CSC337 Assignment 4: security concerns of a Next.js frontend and their mitigation.

- Course catalogue with search
- Login with a signed session cookie
- "My grades" page backed by a grades API
- Admin dashboard and admin API

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run build && npm start   # or: npm run dev
```

## Demo accounts

These accounts exist only in this demo app.

| Email | Password | Role |
|---|---|---|
| admin@crs.test | Admin#2026 | admin |
| student@crs.test | Student#2026 | student |
| sara@crs.test | Sara#2026 | student |

## Security changes (Assignment 4, Part B)

The first commit is the starting point. Each later commit fixes one problem:

| Commit | Problem | Fix |
|---|---|---|
| Add security headers and a nonce-based CSP | no CSP, clickjacking possible, `X-Powered-By: Next.js` | headers in `next.config.mjs`, nonce CSP in `proxy.js` |
| Fix reflected XSS on /courses | search term rendered with `dangerouslySetInnerHTML` | render it as text |
| Keep the grades API key on the server | `NEXT_PUBLIC_GRADES_API_KEY` shipped in the JS bundle | `GRADES_API_KEY` read only on the server (`server-only`) |
| Validate POST /api/courses | any JSON accepted, mass assignment | zod `strictObject` schema, 400 with details |
| Check authorization inside Route Handlers | `/api/admin/users` open to anyone | `requireRole('admin')` in the handler: 401 / 403 |
| Rate limit POST /api/login | unlimited password guesses | 5 attempts per minute per IP, then 429 |

Environment variables after these changes: `SESSION_SECRET` and `GRADES_API_KEY`
(the old `NEXT_PUBLIC_GRADES_API_KEY` value was public and must be rotated).

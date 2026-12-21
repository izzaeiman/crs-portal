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

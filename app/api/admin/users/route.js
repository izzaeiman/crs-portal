import { users, publicUser } from '@/lib/users';

// GET /api/admin/users - used by the admin dashboard.
// The /admin pages are protected by proxy.js, and only admins see the Admin link.
export async function GET() {
  return Response.json({ data: users.map(publicUser) });
}

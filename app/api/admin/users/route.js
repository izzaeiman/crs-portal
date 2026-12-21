import { users, publicUser } from '@/lib/users';
import { requireRole } from '@/lib/auth';

// GET /api/admin/users - admins only, checked here and not just in proxy.js or the UI
export async function GET() {
  const { error } = await requireRole('admin');
  if (error) return error;

  // send only what the dashboard shows
  return Response.json({ data: users.map(u => {
    const { id, name, email, role } = publicUser(u);
    return { id, name, email, role };
  }) });
}

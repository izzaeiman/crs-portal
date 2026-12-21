import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { users } from '@/lib/users';
import { listCourses } from '@/lib/courses';

export const metadata = { title: 'Admin | CRS Portal' };

export default async function AdminPage() {
  // proxy.js redirects non-admins first, but the page does not rely on it
  const session = await getSession();
  if (!session) redirect('/login');
  if (session.role !== 'admin') {
    return <><h1>403</h1><p className="card">This page is for administrators only.</p></>;
  }

  const accounts = users.map(({ id, name, email, role }) => ({ id, name, email, role }));
  return (
    <>
      <h1>Admin dashboard</h1>
      <div className="card">
        <h2>Accounts</h2>
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>
            {accounts.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h2>Courses</h2>
        <p className="muted">{listCourses().length} courses in the catalogue.</p>
      </div>
    </>
  );
}

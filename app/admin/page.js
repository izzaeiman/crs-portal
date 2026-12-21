import { users, publicUser } from '@/lib/users';
import { listCourses } from '@/lib/courses';

export const metadata = { title: 'Admin | CRS Portal' };

// Protected by proxy.js (matcher: /admin/:path*)
export default async function AdminPage() {
  const accounts = users.map(publicUser);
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

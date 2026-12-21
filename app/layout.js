import './globals.css';
import Link from 'next/link';
import { getSession } from '@/lib/session';

export const metadata = {
  title: 'CRS Portal',
  description: 'Course Registration System portal',
};

export default async function RootLayout({ children }) {
  const session = await getSession();
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/" className="brand">CRS Portal</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/grades">My grades</Link>
            {/* Only admins see this link */}
            {session?.role === 'admin' && <Link href="/admin">Admin</Link>}
            {session ? (
              <form action="/api/logout" method="post">
                <button className="link" type="submit">Log out ({session.name})</button>
              </form>
            ) : (
              <Link href="/login">Log in</Link>
            )}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

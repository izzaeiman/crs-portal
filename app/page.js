import Link from 'next/link';
import { getSession } from '@/lib/session';

export default async function Home() {
  const session = await getSession();
  return (
    <>
      <h1>Course Registration System</h1>
      <div className="card">
        <p>{session ? `Welcome back, ${session.name}.` : 'Log in to see your grades.'}</p>
        <p className="muted">
          Browse the <Link href="/courses">course catalogue</Link> or check <Link href="/grades">your grades</Link>.
        </p>
      </div>
    </>
  );
}

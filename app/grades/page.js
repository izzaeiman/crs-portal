import Link from 'next/link';
import { getSession } from '@/lib/session';
import GradesWidget from '@/components/GradesWidget';

export const metadata = { title: 'My grades | CRS Portal' };

export default async function GradesPage() {
  const session = await getSession();
  if (!session) {
    return (
      <>
        <h1>My grades</h1>
        <p className="card">Please <Link href="/login">log in</Link> to see your grades.</p>
      </>
    );
  }
  return (
    <>
      <h1>My grades</h1>
      <div className="card"><GradesWidget studentId={session.id} /></div>
    </>
  );
}

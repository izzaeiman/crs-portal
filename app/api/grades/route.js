import { getSession } from '@/lib/session';
import { getGradesForStudent } from '@/lib/grades';

// GET /api/grades - the logged-in student's own grades.
// The API key for the grades service stays on the server (GRADES_API_KEY, no NEXT_PUBLIC_ prefix),
// and the student id comes from the session, never from the query string.
export async function GET() {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: 'Not authenticated' }, { status: 401 });
  }
  try {
    return Response.json({ data: getGradesForStudent(session.id) });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Grades are unavailable right now' }, { status: err.status ?? 500 });
  }
}

import { fetchGradesFromService } from '@/lib/grades';

// GET /api/grades?studentId=u2   (header x-api-key required)
export async function GET(request) {
  const apiKey = request.headers.get('x-api-key');
  const studentId = request.nextUrl.searchParams.get('studentId');
  try {
    const data = fetchGradesFromService(apiKey, process.env.NEXT_PUBLIC_GRADES_API_KEY, studentId);
    return Response.json({ data });
  } catch (err) {
    return Response.json({ error: err.message }, { status: err.status ?? 500 });
  }
}

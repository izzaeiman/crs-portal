import { listCourses, findCourse, addCourse } from '@/lib/courses';
import { CourseInput, toDetails } from '@/lib/validation';
import { requireRole } from '@/lib/auth';

// GET /api/courses
export async function GET(request) {
  const q = request.nextUrl.searchParams.get('q') ?? '';
  return Response.json({ data: listCourses(q) });
}

// POST /api/courses - add a course (admins only)
export async function POST(request) {
  const { error } = await requireRole('admin');
  if (error) return error;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON' }, { status: 400 });
  }

  const parsed = CourseInput.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: 'Invalid course', details: toDetails(parsed.error) }, { status: 400 });
  }
  if (findCourse(parsed.data.code)) {
    return Response.json({ error: `Course ${parsed.data.code} already exists` }, { status: 409 });
  }

  // only the validated fields are stored; enrolled is always set by the server
  const course = addCourse({ ...parsed.data, enrolled: 0 });
  return Response.json({ data: course }, { status: 201 });
}

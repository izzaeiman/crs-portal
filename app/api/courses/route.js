import { listCourses, addCourse } from '@/lib/courses';

// GET /api/courses
export async function GET(request) {
  const q = request.nextUrl.searchParams.get('q') ?? '';
  return Response.json({ data: listCourses(q) });
}

// POST /api/courses - add a course (called from the admin dashboard)
export async function POST(request) {
  const body = await request.json();
  const course = addCourse({ enrolled: 0, ...body });
  return Response.json({ data: course }, { status: 201 });
}

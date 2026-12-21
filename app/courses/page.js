import { listCourses } from '@/lib/courses';

export const metadata = { title: 'Courses | CRS Portal' };

export default async function CoursesPage({ searchParams }) {
  const { q = '' } = await searchParams;
  const courses = listCourses(q);

  return (
    <>
      <h1>Courses</h1>
      <form className="row" action="/courses">
        <input name="q" defaultValue={q} placeholder="Search by code or title" aria-label="Search courses" />
        <button type="submit">Search</button>
      </form>

      {/* Show the search term in bold */}
      {q && <p className="result" dangerouslySetInnerHTML={{ __html: `Results for <b>${q}</b>` }} />}

      <table>
        <thead>
          <tr><th>Code</th><th>Title</th><th>Dept</th><th>Credits</th><th>Seats</th></tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c.code}>
              <td>{c.code}</td><td>{c.title}</td><td>{c.department}</td>
              <td>{c.creditHours}</td><td>{c.enrolled}/{c.capacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

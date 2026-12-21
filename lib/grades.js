// lib/grades.js - stands in for an external "grades service" that is protected by an API key.
// 'server-only' makes the build fail if a Client Component ever imports this file.
import 'server-only';

const GRADES = {
  u2: [
    { course: 'CSC336', grade: 'A-' },
    { course: 'CSC337', grade: 'B+' },
    { course: 'SEN301', grade: 'A' },
  ],
  u3: [
    { course: 'CSC336', grade: 'B' },
    { course: 'AIC201', grade: 'A' },
  ],
};

function gradesService(apiKey, studentId) {
  if (!apiKey || apiKey !== process.env.GRADES_API_KEY) {
    const err = new Error('grades service rejected the API key');
    err.status = 502;
    throw err;
  }
  return GRADES[studentId] ?? [];
}

// Data access function: the key is read on the server and never leaves it.
export function getGradesForStudent(studentId) {
  return gradesService(process.env.GRADES_API_KEY, studentId);
}

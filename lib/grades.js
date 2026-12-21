// lib/grades.js - stands in for an external "grades service" that is protected by an API key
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

export function fetchGradesFromService(apiKey, expectedKey, studentId) {
  if (!apiKey || apiKey !== expectedKey) {
    const err = new Error('grades service rejected the API key');
    err.status = 401;
    throw err;
  }
  return GRADES[studentId] ?? [];
}

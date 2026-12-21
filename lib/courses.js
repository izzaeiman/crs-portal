// lib/courses.js - in-memory course catalogue (resets when the server restarts)
const courses = [
  { code: 'CSC101', title: 'Programming Fundamentals', department: 'CS', creditHours: 3, capacity: 50, enrolled: 41 },
  { code: 'CSC336', title: 'Web Technologies', department: 'CS', creditHours: 3, capacity: 40, enrolled: 38 },
  { code: 'CSC337', title: 'Advanced Web Technologies', department: 'CS', creditHours: 3, capacity: 40, enrolled: 35 },
  { code: 'SEN301', title: 'Software Design and Architecture', department: 'SE', creditHours: 3, capacity: 45, enrolled: 30 },
  { code: 'AIC201', title: 'Machine Learning Fundamentals', department: 'AI', creditHours: 4, capacity: 35, enrolled: 35 },
  { code: 'DSC220', title: 'Data Visualization', department: 'DS', creditHours: 2, capacity: 30, enrolled: 12 },
];

export function listCourses(query = '') {
  const q = query.trim().toLowerCase();
  if (!q) return courses;
  return courses.filter(c => c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q));
}

export function findCourse(code) {
  return courses.find(c => c.code === code) ?? null;
}

export function addCourse(course) {
  courses.push(course);
  return course;
}

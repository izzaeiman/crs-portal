'use client';

import { useEffect, useState } from 'react';

export default function GradesWidget() {
  const [grades, setGrades] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // No API key and no student id from the browser: the Route Handler uses the session cookie
    fetch('/api/grades')
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(body => setGrades(body.data))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p className="error">Could not load grades ({error}).</p>;
  if (!grades) return <p className="muted">Loading grades...</p>;
  if (!grades.length) return <p className="muted">No grades yet.</p>;

  return (
    <table>
      <thead><tr><th>Course</th><th>Grade</th></tr></thead>
      <tbody>
        {grades.map(g => <tr key={g.course}><td>{g.course}</td><td>{g.grade}</td></tr>)}
      </tbody>
    </table>
  );
}

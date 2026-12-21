'use client';

import { useEffect, useState } from 'react';

export default function GradesWidget({ studentId }) {
  const [grades, setGrades] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/grades?studentId=${studentId}`, {
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_GRADES_API_KEY },
    })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(body => setGrades(body.data))
      .catch(err => setError(err.message));
  }, [studentId]);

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

import React, { useState } from 'react';
import StudentCard from './StudentCard';

export default function StudentList({ students }){
  const [visibleCount, setVisibleCount] = useState(10);

  const showMore = () => setVisibleCount(20);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Student Catalog</h1>
        <p className="text-muted mb-0">Showing {Math.min(visibleCount, students.length)} of {students.length}</p>
      </div>

      <div className="row g-4">
        {students.slice(0, visibleCount).map(student => (
          <div key={student.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <StudentCard student={student} />
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center mt-4">
        {visibleCount < students.length ? (
          <button className="btn btn-primary btn-lg rounded-pill px-4" onClick={showMore}>See more</button>
        ) : (
          <button className="btn btn-secondary btn-lg rounded-pill px-4" disabled>See more</button>
        )}
      </div>
    </div>
  );
}

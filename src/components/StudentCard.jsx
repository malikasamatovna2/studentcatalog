import React from 'react';
import { Link } from 'react-router-dom';

export default function StudentCard({ student }){
  return (
    <div className="card h-100 shadow-sm">
      <Link to={`/students/${student.id}`} className="text-decoration-none text-light d-block h-100" style={{cursor: 'pointer'}}>
        <img src={student.image} className="card-img-top" alt={student.fullName} style={{height:180, objectFit:'cover'}} />

        <div className="card-body">
          <h5 className="card-title mb-1">{student.fullName}</h5>
          <p className="text-muted small mb-1">Group: <span className="badge bg-info text-dark ms-2">{student.group}</span></p>
          <p className="small mb-2">Year: {student.year}</p>
        </div>

        <div className="card-footer bg-white border-0">
          <span className="fw-semibold">GPA: {student.gpa}</span>
        </div>
      </Link>
    </div>
  );
}

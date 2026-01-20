import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function StudentDetail({ students = [] }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const sid = Number(id);
  const student = students.find(s => s.id === sid);

  if (!student) {
    return (
      <div className="container mt-4">
        <div className="card p-4">
          <h3 className="mb-3">Student not found</h3>
          <Link to="/" className="btn btn-primary">Back to list</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card p-3">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-4 text-center">
            <img
              src={student.image}
              alt={student.fullName}
              className="img-fluid rounded mb-2"
              style={{ maxHeight: 300, objectFit: 'cover' }}
            />
          </div>

          <div className="col-12 col-md-8">
            <h2>{student.fullName}</h2>
            <p className="text-muted mb-2">Group: <strong>{student.group}</strong></p>

            <div className="row">
              <div className="col-6">
                <p className="mb-1"><strong>ID:</strong> {student.id}</p>
                <p className="mb-1"><strong>Year:</strong> {student.year}</p>
              </div>
              <div className="col-6">
                <p className="mb-1"><strong>GPA:</strong> {student.gpa}</p>
              </div>
            </div>

            <div className="mt-3">
              <button className="btn btn-outline-light me-2" onClick={() => navigate(-1)}>Back</button>
              <Link to="/" className="btn btn-primary">Back to list</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

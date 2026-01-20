import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import students from './data/students';

export default function App(){
  return (
    <div className="container mt-4 mb-5">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark rounded shadow-sm mb-4 p-2">
        <div className="container-fluid px-2">
          <Link className="navbar-brand fw-bold" to="/">Student Catalog</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList students={students} />} />
        <Route path="/students/:id" element={<StudentDetail students={students} />} />
      </Routes>
    </div>
  );
}

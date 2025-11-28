import React, { useEffect, useState } from "react";
import { fetchStudents } from "../api";
import StudentCard from "./StudentCard";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents()
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch student data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="student-list">
      {students.map((stu) => (
        <StudentCard key={stu.id} student={stu} />
      ))}
    </div>
  );
}

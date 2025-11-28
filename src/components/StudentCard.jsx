export default function StudentCard({ student }) {
  return (
    <div className="card">
      <h3>
        {student.firstName} {student.lastName}
      </h3>
      <p>Email: {student.email}</p>
      <p>Age: {student.age}</p>
      <p>City: {student.address.city}</p>
    </div>
  );
}

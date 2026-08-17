import Student from "./Componets/Student";

function App() {
  const students = [
    {
      id: "STU001",
      name: "Rahul Patel",
      course: "BCA",
      year: "1st Year",
      email: "rahul@gmail.com",
    },
    {
      id: "STU002",
      name: "Priya Shah",
      course: "BCA",
      year: "2nd Year",
      email: "priya@gmail.com",
    },
    {
      id: "STU003",
      name: "Amit Mehta",
      course: "BCA",
      year: "3rd Year",
      email: "amit@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-200 p-10">
      <h1 className="mb-10 text-center text-3xl font-bold text-gray-800">
        Student ID Cards
      </h1>

      <div className="flex flex-wrap justify-center gap-8">
        {students.map((student) => (
          <Student key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;
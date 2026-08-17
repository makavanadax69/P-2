function Student({ student }) {
  return (
    <div className="w-80 overflow-hidden rounded-2xl bg-white shadow-xl">
      {/* Header */}
      <div className="bg-blue-600 px-5 py-4 text-center text-white">
        <h1 className="text-xl font-bold">ABC COLLEGE</h1>
        <p className="text-sm">STUDENT ID CARD</p>
      </div>

      {/* Student Details */}
      <div className="p-5">
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
          {student.name.charAt(0)}
        </div>

        <h2 className="text-center text-xl font-bold text-gray-800">
          {student.name}
        </h2>

        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <p>
            <span className="font-semibold">Student ID:</span>{" "}
            {student.id}
          </p>

          <p>
            <span className="font-semibold">Course:</span>{" "}
            {student.course}
          </p>

          <p>
            <span className="font-semibold">Year:</span>{" "}
            {student.year}
          </p>

          <p>
            <span className="font-semibold">Email:</span>{" "}
            {student.email}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-100 px-5 py-3 text-center text-xs text-gray-500">
        Valid Student ID Card
      </div>
    </div>
  );
}

export default Student;
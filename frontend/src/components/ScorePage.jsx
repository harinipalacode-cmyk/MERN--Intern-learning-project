const ScorePage = () => {

  const students = [
    { id: 1, name: 'Arun Kumar', subject: 'Java', marks: 92 },
    { id: 2, name: 'Priya', subject: 'React', marks: 85 },
    { id: 3, name: 'Rahul', subject: 'Python', marks: 68 },
    { id: 4, name: 'Divya', subject: 'Java', marks: 45 },
    { id: 5, name: 'Karthik', subject: 'React', marks: 78 }
  ]

  const average = students.reduce(
    (total, student) => total + student.marks, 0
  ) / students.length

  const getGrade = (marks) => {
    if (marks >= 90) return 'A+'
    if (marks >= 80) return 'A'
    if (marks >= 70) return 'B'
    if (marks >= 60) return 'C'
    if (marks >= 50) return 'D'
    return 'F'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Heading */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
        Student Score Management
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        View and monitor student academic performance.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-violet-600">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-3xl font-bold text-violet-700 mt-2">
            {students.length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500">Average Marks</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {average.toFixed(1)}%
          </h2>
        </div>

      </div>

      {/* Marks Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="text-xl font-bold text-gray-800">
            Student Marks
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-violet-100 text-violet-900">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Student Name</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Marks</th>
                <th className="p-4">Grade</th>
                <th className="p-4">Result</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr
                  key={student.id}
                  className="border-t hover:bg-violet-50 transition"
                >

                  <td className="p-4">{student.id}</td>

                  <td className="p-4 font-medium text-gray-800">
                    {student.name}
                  </td>

                  <td className="p-4">{student.subject}</td>

                  <td className="p-4 font-semibold">
                    {student.marks}/100
                  </td>

                  <td className="p-4">
                    <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {getGrade(student.marks)}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      student.marks >= 50
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {student.marks >= 50 ? 'Pass' : 'Fail'}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  )
}

export default ScorePage
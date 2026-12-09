import { useState } from 'react'

const AttendencePage = () => {

  const [attendance, setAttendance] = useState([
    { id: 1, name: 'Arun Kumar', date: '09-12-2026', status: 'Present' },
    { id: 2, name: 'Priya', date: '09-12-2026', status: 'Absent' },
    { id: 3, name: 'Rahul', date: '09-12-2026', status: 'Present' },
    { id: 4, name: 'Divya', date: '09-12-2026', status: 'Present' }
  ])

  const updateStatus = (id, status) => {
    setAttendance(attendance.map((item) =>
      item.id === id ? { ...item, status } : item
    ))
  }

  const presentCount = attendance.filter(
    (item) => item.status === 'Present'
  ).length

  const absentCount = attendance.filter(
    (item) => item.status === 'Absent'
  ).length

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-2xl font-bold text-gray-800">
        Attendance Management
      </h1>

      <p className="text-gray-500 mt-1 mb-6">
        Monitor and manage daily attendance.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">{attendance.length}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-green-600">Present</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {presentCount}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <p className="text-red-600">Absent</p>
          <h2 className="text-3xl font-bold text-red-600 mt-2">
            {absentCount}
          </h2>
        </div>

      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Today's Attendance
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Student Name</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">

                  <td className="p-4">{item.id}</td>
                  <td className="p-4 font-medium">{item.name}</td>
                  <td className="p-4">{item.date}</td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'Present'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                      className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                    </select>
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

export default AttendencePage
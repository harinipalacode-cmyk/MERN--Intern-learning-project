const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-violet-700 to-purple-500 rounded-2xl p-8 md:p-12 text-white shadow-lg">
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome to Student Management System!
        </h1>

        <p className="mt-4 text-violet-100 text-lg">
          Manage student information, attendance and academic records
          easily in one place.
        </p>

        <p className="mt-3 text-sm text-violet-200">
          Your complete student management solution.
        </p>
      </div>

      {/* Features Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          What You Can Do
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Student Management */}
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <div className="w-12 h-12 bg-violet-100 text-violet-700 rounded-lg flex items-center justify-center text-2xl">
              👨‍🎓
            </div>

            <h3 className="text-lg font-bold mt-4 text-gray-800">
              Student Management
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              Add, view and manage student details efficiently.
            </p>
          </div>

          {/* Attendance */}
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <div className="w-12 h-12 bg-green-100 text-green-700 rounded-lg flex items-center justify-center text-2xl">
              📋
            </div>

            <h3 className="text-lg font-bold mt-4 text-gray-800">
              Attendance Tracking
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              Monitor daily student attendance and status.
            </p>
          </div>

          {/* Academic Records */}
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
            <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-lg flex items-center justify-center text-2xl">
              📊
            </div>

            <h3 className="text-lg font-bold mt-4 text-gray-800">
              Academic Records
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              Keep student information organized in one place.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 bg-white rounded-xl border p-6 text-center shadow-sm">
        <h2 className="text-xl font-bold text-violet-800">
          Simple. Smart. Organized.
        </h2>

        <p className="text-gray-500 mt-2">
          Making student administration easier and more efficient.
        </p>
      </div>

    </div>
  )
}

export default Home
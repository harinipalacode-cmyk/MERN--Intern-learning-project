function Studentcard(props) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300">

      {/* Student Icon */}
      <div className="w-14 h-14 bg-violet-100 rounded-full flex items-center justify-center text-2xl mb-4">
        🎓
      </div>

      {/* Student Name */}
      <h1 className="text-xl font-bold text-gray-800">
        {props.Name}
      </h1>

      {/* Roll Number */}
      <div className="mt-3">
        <p className="text-sm text-gray-500">
          Roll Number
        </p>

        <p className="text-lg font-semibold text-violet-700">
          {props.rollno}
        </p>
      </div>

      {/* Student Status */}
      <div className="mt-4 pt-3 border-t">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
          Active Student
        </span>
      </div>

    </div>
  )
}

export default Studentcard
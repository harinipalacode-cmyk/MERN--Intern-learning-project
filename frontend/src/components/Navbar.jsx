import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-violet-800 text-white px-6 py-4 shadow-lg">

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Logo / Title */}
        <h1 className="text-xl md:text-2xl font-bold">
          🎓 Student Management System
        </h1>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center items-center gap-6">

          <Link
            to="/home"
            className="hover:text-violet-200 font-medium transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/scorepage"
            className="hover:text-violet-200 font-medium transition duration-300"
          >
            Score Page
          </Link>

          <Link
            to="/attendencepage"
            className="hover:text-violet-200 font-medium transition duration-300"
          >
            Attendance
          </Link>

        </div>

      </div>

    </nav>
  )
}

export default Navbar
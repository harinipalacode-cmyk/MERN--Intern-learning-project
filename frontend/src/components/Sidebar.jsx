import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition duration-200 ${
      isActive
        ? 'bg-violet-600 text-white font-semibold shadow-md'
        : 'text-violet-100 hover:bg-violet-700 hover:text-white'
    }`

  return (
    <div className="w-64 min-h-screen bg-violet-900 p-5 flex flex-col shadow-lg">

      {/* Sidebar Heading */}
      <h2 className="text-xl font-bold text-white mb-8 border-b border-violet-700 pb-4">
        ☰ Menu
      </h2>

      {/* Main Navigation */}
      <div className="flex flex-col gap-2">

        <NavLink to="/" className={linkStyle}>
          🏠 Dashboard
        </NavLink>

        <NavLink to="/about" className={linkStyle}>
          ℹ️ About
        </NavLink>

        <NavLink to="/student" className={linkStyle}>
          👨‍🎓 Students
        </NavLink>

        <NavLink to="/setting" className={linkStyle}>
          ⚙️ Settings
        </NavLink>

        <NavLink to="/crash" className={linkStyle}>
          🧪 Crash Test
        </NavLink>

      </div>

      {/* Account Section */}
      <div className="mt-8">

        <h3 className="text-sm font-semibold text-violet-300 uppercase mb-3 px-3">
          Account
        </h3>

        <div className="flex flex-col gap-2">

          <NavLink to="/register" className={linkStyle}>
            📝 Register
          </NavLink>

          <NavLink to="/login" className={linkStyle}>
            🔐 Login
          </NavLink>

          <NavLink to="/chatbot" className={linkStyle}>
            🤖 Chatbot
          </NavLink>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="mt-auto pt-6 border-t border-violet-700">
        <p className="text-xs text-violet-300 text-center">
          Student Management System
        </p>
        <p className="text-xs text-violet-400 text-center mt-1">
          © 2026 All Rights Reserved
        </p>
      </div>

    </div>
  )
}

export default Sidebar
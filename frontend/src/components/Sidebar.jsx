import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-50 h-140 bg-gray-500 p-5 flex flex-col">
      <h2 className="font-bold">Menu</h2>
      <Link to="/" className="mt-3">Dashboard</Link>
      <Link to="/about" className="mt-3">About</Link>
      <Link to="/student" className="mt-3">Students</Link>
      <Link to="/setting" className="mt-3">Settings</Link>
      <Link to="/crash" className="mt-3">Crash Test</Link>
      <Link to="/register" className="mt-3">Register</Link>
      <Link to="/login" className="mt-3">Login</Link>
    </div>
  )
}

export default Sidebar
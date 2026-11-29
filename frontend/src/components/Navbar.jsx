import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-blue-500 text-2x p-4 text-white flex flex-row justify-between items-center">
        <h1 className="text-xl font-bold">student Management System</h1>
        <Link to="/home" className="mt-3">Home</Link>
        <Link to="/scorepage" className="mt-3">ScorePage</Link>
        <Link to="/attendencepage" className="mt-3">AttendencePage</Link>
        
    </nav>
  )
}

export default Navbar
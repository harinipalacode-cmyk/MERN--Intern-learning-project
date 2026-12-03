import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
//import Counter from './components/Counter'
import UserInput from './components/UserInput'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Crash from './pages/Crash'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
import Login from './pages/Login'


const App = () => {
  
  return (
    <>
      
      <Navbar/> 
      <div className="flex ">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
           <Route path="/" element={<Dashboard/>}/>
           <Route path="/about" element={<About/>}/>
           <Route path="/student" element={<Students/>}/>
           <Route path="/setting" element={<Settings/>}/>
           <Route path="/crash" element={<Crash/>}/>
           <Route path="/register" element={<Register/>}/>
           <Route path="/login" element={<Login/>}/>
        </Routes>
        </ErrorBoundary>
      </div> 
      <Footer/>
      <UserInput/> 
      
    </>
  )
}

export default App
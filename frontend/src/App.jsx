import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import About from "./components/About";
import Students from "./components/Students";
import Settings from "./components/Settings";
import Crash from "./pages/Crash";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Chatbot from "./components/Chatbot";
import ScorePage from "./components/ScorePage";
import UserInput from "./components/UserInput";

import ErrorBoundary from "./components/ErrorBoundary";

const App = () => {

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">

            {/* Navbar */}
            <Navbar />

            {/* Main Layout */}
            <div className="flex flex-1">

                {/* Sidebar */}
                <Sidebar />

                {/* Page Content */}
                <main className="flex-1 min-w-0">

                    <ErrorBoundary>
                        <Routes>

                            <Route path="/" element={<Dashboard />} />

                            <Route path="/about" element={<About />} />

                            <Route path="/student" element={<Students />} />

                            <Route path="/scorepage" element={<ScorePage />} />

                            <Route path="/attendencepage" element={<div>Attendance Page</div>} />

                            <Route path="/setting" element={<Settings />} />

                            <Route path="/crash" element={<Crash />} />

                            <Route path="/register" element={<Register />} />

                            <Route path="/login" element={<Login />} />

                            <Route path="/chatbot" element={<Chatbot />} />

                        </Routes>
                    </ErrorBoundary>

                </main>

            </div>

            {/* Footer */}
            <Footer />

            {/* User Input Component */}
            <UserInput />

        </div>
    );
};

export default App;
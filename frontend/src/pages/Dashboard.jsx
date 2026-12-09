import { useEffect, useState } from "react";
import socket from "../services/socket";

function Dashboard() {

    const [connectionStatus, setConnectionStatus] = useState(
        socket.connected ? "Connected" : "Disconnected"
    );

    useEffect(() => {

        const handleConnect = () => {
            console.log("Connected to server:", socket.id);
            setConnectionStatus("Connected");
        };

        const handleError = (error) => {
            console.log("Connection error:", error.message);
            setConnectionStatus("Connection Error");
        };

        const handleDisconnect = () => {
            console.log("Disconnected from server");
            setConnectionStatus("Disconnected");
        };

        socket.on("connect", handleConnect);
        socket.on("connect_error", handleError);
        socket.on("disconnect", handleDisconnect);

        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleError);
            socket.off("disconnect", handleDisconnect);

            socket.disconnect();
        };

    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-8">

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-violet-800 to-purple-500 p-8 rounded-2xl text-white shadow-lg mb-8">

                <h1 className="text-3xl font-bold">
                    Welcome to Student Dashboard! 🎓
                </h1>

                <p className="mt-3 text-violet-100">
                    Manage students, monitor attendance and track academic performance.
                </p>

            </div>

            {/* Connection Status */}
            <div className="bg-white rounded-xl shadow-sm border p-5 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">

                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Server Connection
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Socket.IO real-time connection status
                    </p>
                </div>

                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    connectionStatus === "Connected"
                        ? "bg-green-100 text-green-700"
                        : connectionStatus === "Connection Error"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                }`}>
                    ● {connectionStatus}
                </span>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-violet-600 hover:shadow-lg transition">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 font-medium">
                                Student Management
                            </p>

                            <h2 className="text-xl font-bold text-violet-700 mt-3">
                                Students
                            </h2>
                        </div>

                        <span className="text-4xl">👨‍🎓</span>
                    </div>

                    <p className="text-sm text-gray-400 mt-3">
                        Add and manage student records.
                    </p>

                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500 hover:shadow-lg transition">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 font-medium">
                                Attendance Management
                            </p>

                            <h2 className="text-xl font-bold text-green-600 mt-3">
                                Attendance
                            </h2>
                        </div>

                        <span className="text-4xl">📋</span>
                    </div>

                    <p className="text-sm text-gray-400 mt-3">
                        Monitor student attendance.
                    </p>

                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500 hover:shadow-lg transition">

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 font-medium">
                                Academic Performance
                            </p>

                            <h2 className="text-xl font-bold text-orange-600 mt-3">
                                Scores
                            </h2>
                        </div>

                        <span className="text-4xl">📊</span>
                    </div>

                    <p className="text-sm text-gray-400 mt-3">
                        View student marks and grades.
                    </p>

                </div>

            </div>

            {/* Information Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border">

                <h2 className="text-xl font-bold text-violet-800 mb-3">
                    About Dashboard
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    The Student Management System provides a simple way to
                    manage student details, track attendance and monitor
                    academic scores. The Socket.IO connection helps the
                    frontend communicate with the backend in real time.
                </p>

            </div>

        </div>
    );
}

export default Dashboard;
import { useState } from "react";
import { loginStudent } from "../services/StudentApi";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            const response = await loginStudent({
                email: email,
                password: password
            });

            alert(response.message || "Login successful!");

            setPassword("");

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-5">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border border-violet-100">

                {/* Heading */}
                <div className="text-center mb-8">

                    <div className="text-5xl mb-3">
                        🎓
                    </div>

                    <h2 className="text-3xl font-bold text-violet-800">
                        Student Login
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Welcome back! Please login to continue.
                    </p>

                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin}>

                    <div className="mb-5">

                        <label className="block text-gray-700 font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                            required
                        />

                    </div>

                    <div className="mb-6">

                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-violet-700 text-white py-3 rounded-lg font-semibold hover:bg-violet-800 transition disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-gray-400 text-sm mt-6">
                    Student Management System
                </p>

            </div>

        </div>
    );
}

export default Login;
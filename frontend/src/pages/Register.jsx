import { useState } from "react";
import { registerStudent } from "../services/StudentApi";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Number(form.age) <= 0) {
            alert("Please enter a valid age");
            return;
        }

        if (form.password.length < 6) {
            alert("Password must contain at least 6 characters");
            return;
        }

        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            formData.append(key, value);
        });

        if (file) {
            formData.append("file", file);
        }

        try {
            setLoading(true);

            const response = await registerStudent(formData);

            alert(response.message || "Registration successful!");

            navigate("/login");

        } catch (error) {
            console.log("Registration error:", error);
            console.log("Server response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-5">

            <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg border border-violet-100">

                {/* Heading */}
                <div className="text-center mb-7">

                    <div className="text-5xl mb-3">
                        🎓
                    </div>

                    <h2 className="text-3xl font-bold text-violet-800">
                        Student Registration
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Create your student account
                    </p>

                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Department
                        </label>

                        <input
                            name="department"
                            placeholder="Enter your department"
                            value={form.department}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Age
                        </label>

                        <input
                            name="age"
                            type="number"
                            min="1"
                            placeholder="Enter your age"
                            value={form.age}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>

                        <input
                            name="password"
                            type="password"
                            placeholder="Create a password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            minLength="6"
                            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Profile Image
                        </label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/gif,image/webp,image/avif"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="w-full border border-gray-300 p-3 rounded-lg text-sm"
                        />

                        <p className="text-xs text-gray-400 mt-1">
                            Upload your profile image (optional).
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-violet-700 text-white p-3 rounded-lg font-semibold hover:bg-violet-800 transition disabled:bg-gray-400"
                    >
                        {loading ? "Registering..." : "Create Account"}
                    </button>

                </form>

                {/* Login Link */}
                <p className="text-center text-gray-500 mt-6 text-sm">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="text-violet-700 font-semibold hover:underline"
                    >
                        Login
                    </button>
                </p>

            </div>

        </div>
    );
}

export default Register;
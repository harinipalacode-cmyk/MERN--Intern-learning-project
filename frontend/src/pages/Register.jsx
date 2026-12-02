import { useState } from "react";
import { addStudent } from "../services/StudentApi";

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    });
    const [file, setFile] = useState(null);


    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        Object.entries(form).forEach(([key, value]) => formData.append(key, value));
        if (file) {
            formData.append("file", file);
        }

        try {
            await addStudent(formData);
            alert("Registration successful!");
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };
    return (
        <div>
            <h2>Student Registration</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" onChange={handleChange} required />
                <input name="email" placeholder="Email" onChange={handleChange} required />
                <input name="department" placeholder="Department" onChange={handleChange} required />
                <input name="age" placeholder="Age" onChange={handleChange} required />
                <input
                    name="file"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;

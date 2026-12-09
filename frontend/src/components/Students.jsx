import React, { useState, useEffect, useCallback } from "react";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../services/StudentApi";

function Students() {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    });

    const [editId, setEditId] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [imageInputKey, setImageInputKey] = useState(0);
    const [search, setSearch] = useState("");

    // GET - Fetch Students
    const fetchStudents = useCallback(async () => {

        try {
            setErrorMessage("");

            const data = await getStudents();

            console.log("Students API response:", data);

            // Handle different API response formats
            let studentList = [];

            if (Array.isArray(data)) {
                studentList = data;
            }
            else if (Array.isArray(data?.students)) {
                studentList = data.students;
            }
            else if (Array.isArray(data?.data)) {
                studentList = data.data;
            }
            else if (Array.isArray(data?.data?.students)) {
                studentList = data.data.students;
            }
            else if (Array.isArray(data?.results)) {
                studentList = data.results;
            }
            else {
                console.log("Unexpected API response format:", data);
                setErrorMessage("Unable to read student data from the server.");
            }

            setStudents(studentList);

        } catch (error) {
            console.log("Error fetching students:", error);

            setStudents([]);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to fetch students. Please check your backend connection."
            );

        } finally {
            setLoading(false);
        }

    }, []);

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // Handle Input Changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // POST - Add Student / PUT - Update Student
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (Number(formData.age) <= 0) {
            alert("Please enter a valid age");
            return;
        }

        try {

            setSaving(true);

            const studentData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editId) {

                // PUT - Update Student
                await updateStudent(editId, studentData);

                alert("Student updated successfully!");

            } else {

                // POST - Add Student
                const multipartData = new FormData();

                Object.entries(studentData).forEach(([key, value]) => {
                    multipartData.append(key, value);
                });

                if (imageFile) {
                    multipartData.append("file", imageFile);
                }

                await addStudent(multipartData);

                alert("Student added successfully!");

            }

            handleCancel();

            await fetchStudents();

        } catch (error) {

            console.log("Error submitting student:", error);

            alert(
                error.response?.data?.message ||
                "Error submitting student data"
            );

        } finally {
            setSaving(false);
        }

    };

    // Cancel Update / Reset Form
    const handleCancel = () => {

        setEditId(null);

        setFormData({
            name: "",
            email: "",
            department: "",
            age: ""
        });

        setImageFile(null);

        setImageInputKey((key) => key + 1);

    };

    // Edit Student
    const handleEdit = (student) => {

        setFormData({
            name: student.name || "",
            email: student.email || "",
            department: student.department || "",
            age: student.age ?? ""
        });

        setImageFile(null);

        setImageInputKey((key) => key + 1);

        setEditId(student._id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    // DELETE - Delete Student
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {

            await deleteStudent(id);

            alert("Student deleted successfully!");

            await fetchStudents();

        } catch (error) {

            console.log("Error deleting student:", error);

            alert(
                error.response?.data?.message ||
                "Error deleting student"
            );

        }

    };

    // Search Students
    const filteredStudents = students.filter((student) => {

        const name = (student.name || "").toLowerCase();
        const email = (student.email || "").toLowerCase();
        const department = (student.department || "").toLowerCase();

        const searchValue = search.toLowerCase();

        return (
            name.includes(searchValue) ||
            email.includes(searchValue) ||
            department.includes(searchValue)
        );

    });

    return (

        <div className="min-h-screen bg-gray-50 p-4 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">

                <h1 className="text-3xl font-bold text-violet-900">
                    Student Management
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage student details, registration and records.
                </p>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-violet-600">

                    <p className="text-gray-500 font-medium">
                        Total Students
                    </p>

                    <h2 className="text-3xl font-bold text-violet-700 mt-2">
                        {students.length}
                    </h2>

                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">

                    <p className="text-gray-500 font-medium">
                        Registered Students
                    </p>

                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {students.length}
                    </h2>

                </div>

            </div>

            {/* Student Form */}
            <div className="bg-white rounded-2xl shadow-md border p-6 md:p-8 mb-10">

                <h2 className="text-xl font-bold text-violet-800 mb-6">

                    {editId
                        ? "✏️ Update Student Details"
                        : "➕ Add New Student"}

                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Name */}
                        <div>

                            <label className="block font-semibold text-gray-700 mb-2">
                                Student Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter student name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
                            />

                        </div>

                        {/* Email */}
                        <div>

                            <label className="block font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
                            />

                        </div>

                        {/* Department */}
                        <div>

                            <label className="block font-semibold text-gray-700 mb-2">
                                Department
                            </label>

                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-violet-500"
                            >

                                <option value="">Select Department</option>
                                <option value="IT">IT</option>
                                <option value="CSE">CSE</option>
                                <option value="ECE">ECE</option>
                                <option value="MECH">MECH</option>

                            </select>

                        </div>

                        {/* Age */}
                        <div>

                            <label className="block font-semibold text-gray-700 mb-2">
                                Age
                            </label>

                            <input
                                type="number"
                                name="age"
                                placeholder="Enter age"
                                value={formData.age}
                                onChange={handleChange}
                                required
                                min="1"
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500"
                            />

                        </div>

                    </div>

                    {/* Image Upload */}
                    {!editId && (

                        <div className="mt-5">

                            <label className="block font-semibold text-gray-700 mb-2">
                                Student Profile Image
                            </label>

                            <input
                                key={imageInputKey}
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setImageFile(e.target.files?.[0] || null)
                                }
                                className="w-full border rounded-lg p-3 bg-gray-50"
                            />

                            <p className="text-sm text-gray-400 mt-1">
                                Upload a student profile image.
                            </p>

                        </div>

                    )}

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 mt-7">

                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-violet-700 hover:bg-violet-800 text-white px-7 py-3 rounded-lg font-semibold shadow-md transition disabled:bg-gray-400"
                        >

                            {saving
                                ? "Please wait..."
                                : editId
                                    ? "Update Student"
                                    : "Add Student"}

                        </button>

                        {editId && (

                            <button
                                type="button"
                                onClick={handleCancel}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-7 py-3 rounded-lg font-semibold transition"
                            >
                                Cancel
                            </button>

                        )}

                    </div>

                </form>

            </div>

            {/* Student List */}
            <div className="bg-white rounded-2xl shadow-md border overflow-hidden">

                <div className="p-6 flex flex-col md:flex-row justify-between gap-4">

                    <div>

                        <h2 className="text-xl font-bold text-violet-800">
                            Student List
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            View and manage registered students.
                        </p>

                    </div>

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search students..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500 w-full md:w-72"
                    />

                </div>

                {/* Error Message */}
                {errorMessage && (

                    <div className="mx-6 mb-4 bg-red-50 text-red-600 p-4 rounded-lg">
                        {errorMessage}
                    </div>

                )}

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-violet-100 text-violet-900">

                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Department</th>
                                <th className="p-4">Age</th>
                                <th className="p-4">Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-gray-500">
                                        Loading students...
                                    </td>
                                </tr>

                            ) : filteredStudents.length === 0 ? (

                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-gray-500">
                                        No students found.
                                    </td>
                                </tr>

                            ) : (

                                filteredStudents.map((student) => (

                                    <tr
                                        key={student._id}
                                        className="border-t hover:bg-violet-50 transition"
                                    >

                                        {/* Image */}
                                        <td className="p-4">

                                            {student.imageUrl ? (

                                                <img
                                                    src={student.imageUrl}
                                                    alt={student.name || "Student"}
                                                    className="w-12 h-12 rounded-full object-cover border-2 border-violet-200"
                                                />

                                            ) : (

                                                <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center text-xl">
                                                    👨‍🎓
                                                </div>

                                            )}

                                        </td>

                                        {/* Name */}
                                        <td className="p-4 font-semibold text-gray-800">
                                            {student.name || "-"}
                                        </td>

                                        {/* Email */}
                                        <td className="p-4 text-gray-600">
                                            {student.email || "-"}
                                        </td>

                                        {/* Department */}
                                        <td className="p-4">

                                            <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-sm font-medium">
                                                {student.department || "-"}
                                            </span>

                                        </td>

                                        {/* Age */}
                                        <td className="p-4 text-gray-600">
                                            {student.age ?? "-"}
                                        </td>

                                        {/* Actions */}
                                        <td className="p-4">

                                            <div className="flex gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(student)}
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-sm"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(student._id)}
                                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Students;
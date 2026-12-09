import axios from "axios";

// Backend API URL
const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

// Create Axios instance
const API = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// GET all students
export const getStudents = async () => {
    try {
        const response = await API.get("/");
        console.log("GET Students Response:", response.data);
        return response.data;
    } catch (error) {
        console.log("GET Students Error:", error.response?.data || error.message);
        throw error;
    }
};

// POST - Add student
export const addStudent = async (student) => {
    const response = await API.post("/", student);
    return response.data;
};

// PUT - Update student
export const updateStudent = async (id, student) => {
    const response = await API.put(`/${id}`, student);
    return response.data;
};

// DELETE student
export const deleteStudent = async (id) => {
    const response = await API.delete(`/${id}`);
    return response.data;
};

// REGISTER student
export const registerStudent = async (student) => {
    const response = await API.post("/register", student);
    return response.data;
};

// LOGIN student
export const loginStudent = async (student) => {
    const response = await API.post("/login", student);
    return response.data;
};

// GET student profile
export const getProfile = async () => {
    const response = await API.get("/profile");
    return response.data;
};

export default API;
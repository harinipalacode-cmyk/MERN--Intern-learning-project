import axios from "axios";
const API_URL = "http://localhost:5000/api/students"; 

//GET - get all students

export const getStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
}

//POST - add students

export const addStudent = async (student) => {
    const response = await axios.post(API_URL,student);
    return response.data;
};


//PUT - Update student

export const updateStudent = async (id,student) => {
    const response = await axios.put(`${API_URL}/${id}`,student);
    return response.data;
};

// DELETE - Delete student

export const deleteStudent = async (id)=>{
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
}

//REGISTER student

export const registerStudent = async(student)=>{
    const response = await axios.post(`${API_URL}/register`,student);
    return response.data;
}

export const loginStudent = async (student) => {
    const response = await axios.post(`${API_URL}/login`,student,{withCredentials:true});
    return response.data;
};

export const getProfile = async() => {
    const response = await axios.get(`${API_URL}/profile`,{withCredentials:true});
    return response.data;
}
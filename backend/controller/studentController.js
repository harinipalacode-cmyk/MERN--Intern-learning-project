import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

const emailAlreadyRegistered = async (email) => {
  if (typeof email !== "string" || !email.trim()) {
    return false;
  }

  return Boolean(await Student.exists({ email: email.trim().toLowerCase() }));
};

const handleWriteError = (res, error, fallbackStatus = 500) => {
  if (error.code === 11000) {
    return res.status(409).json({
      message: "This email address is already in use. Use a different email or edit the existing student."
    });
  }

  return res.status(fallbackStatus).json({ message: error.message });
};

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add student
export const addStudent = async (req, res) => {
  try{
    if(await emailAlreadyRegistered(req.body.email)){
      return res.status(409).json({
        message: "This email address is already in use. Use a different email or edit the existing student."
      });
    }

    let imageUrl="";
    let imagePublicId="";

    if(req.file){
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl  = result.secure_url;
      imagePublicId = result.public_id;
    }
     const student = await Student.create({
       name: req.body.name,
       email: req.body.email,
       department:req.body.department,
       age: req.body.age,
       imageUrl: imageUrl,
       imagePublicId: imagePublicId
     });

     if(!student){
        return res.status(400).json({
            message:"Failed to create student"
        });
     }else{
      return res.status(201).json({
        message: "Student created successfully",
        student: student
      });
     }
  }catch(error){
      handleWriteError(res, error);
  }
};

// GET one student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

      res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }
  res.status(200).json(student);
  } catch (err) {
    handleWriteError(res, err, 400);
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//REGISTER Students

export const registerStudent = async(req,res)=>{
  try{
    if(typeof req.body.password !== "string" || req.body.password.length === 0){
      return res.status(400).json({message:"Password is required"});
    }

    if(await emailAlreadyRegistered(req.body.email)){
      return res.status(409).json({
        message: "This email address is already in use. Use a different email or edit the existing student."
      });
    }

    const hashedPassword = await bcrypt.hash(
      req.body.password,10);

    let imageUrl = "";
    let imagePublicId = "";
    if(req.file){
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    const student = await Student.create({
      name:req.body.name,
      email:req.body.email,
      department:req.body.department,
      age:req.body.age,
      password:hashedPassword,
      imageUrl,
      imagePublicId,
      role:"student"
    });

    res.status(201).json({
      message:"Registration successful"
    });
  }catch(error){
    handleWriteError(res, error);
  }
};

//LOGIN - Student


export const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const student = await Student.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");

    if (!student) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }
    
    const token = jwt.sign(
      {id: student._id,
      name: student.name,
      role: student.role },
      process.env.JWT_SECRET,
      {expiresIn: "1d"}
    );

    res.cookie("token",token,{
      httpOnly: true,
      secure:process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge:24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      success: true,
      message: "Login successful"
    });

  } catch (error) {
    console.log("Login error:", error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
};

// LOGOUT- student



// GET PROFILE - student profile

export const getProfile = async (req,res) => {
  try{
    const student = await Student.findById(
      req.user.id
    ).select("-password");

    res.json({
      success:true,
      student
    });
  }catch(error){
    res.status(500).json({
      message: error.message
    });
  }
};

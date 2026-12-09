
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import logger from "../utils/logger.js";

// GET all students
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().select("-password");

        logger.info("All students fetched");

        return res.status(200).json(students);
    } catch (error) {
        logger.error("Error fetching students", {
            error: error.message
        });

        return res.status(500).json({
            message: "Failed to fetch students"
        });
    }
};

// POST - Add student
export const addStudent = async (req, res) => {
    try {
        const { name, email, department, age, password } = req.body;

        if (!name || !email || !department || !age || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await emailAlreadyRegistered(normalizedEmail)) {
            return res.status(409).json({
                message: "Email address is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const student = await Student.create({
            name,
            email: normalizedEmail,
            department,
            age,
            password: hashedPassword,
            imageUrl,
            imagePublicId,
            role: "student"
        });

        logger.info("Student added", {
            studentId: student._id
        });

        return res.status(201).json({
            message: "Student created successfully",
            student: {
                _id: student._id,
                name: student.name,
                email: student.email,
                department: student.department,
                age: student.age,
                imageUrl: student.imageUrl,
                role: student.role
            }
        });

    } catch (error) {
        logger.error("Error adding student", {
            error: error.message
        });

        return handleWriteError(res, error);
    }
};

// GET one student
export const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(student);

    } catch (error) {
        logger.error("Error fetching student", {
            error: error.message
        });

        return res.status(400).json({
            message: "Invalid student ID"
        });
    }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
    try {
        const { name, email, department, age } = req.body;

        const updateData = {};

        if (name !== undefined) updateData.name = name;
        if (email !== undefined) {
            updateData.email = email.trim().toLowerCase();

            const existingStudent = await Student.findOne({
                email: updateData.email,
                _id: { $ne: req.params.id }
            });

            if (existingStudent) {
                return res.status(409).json({
                    message: "Email address is already registered"
                });
            }
        }

        if (department !== undefined) {
            updateData.department = department;
        }

        if (age !== undefined) updateData.age = age;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            updateData.imageUrl = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student updated", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        logger.error("Error updating student", {
            error: error.message
        });

        return handleWriteError(res, error, 400);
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

        logger.info("Student deleted", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        logger.error("Error deleting student", {
            error: error.message
        });

        return res.status(400).json({
            message: "Invalid student ID"
        });
    }
};

// REGISTER student
export const registerStudent = async (req, res) => {
    try {
        const { name, email, department, age, password } = req.body;

        if (!name || !email || !department || !age || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await emailAlreadyRegistered(normalizedEmail)) {
            return res.status(409).json({
                message: "Email address is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const student = await Student.create({
            name,
            email: normalizedEmail,
            department,
            age,
            password: hashedPassword,
            imageUrl,
            imagePublicId,
            role: "student"
        });

        logger.info("Student registered", {
            studentId: student._id
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful"
        });

    } catch (error) {
        logger.error("Error registering student", {
            error: error.message
        });

        return handleWriteError(res, error);
    }
};

// LOGIN student
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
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
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("Student logged in", {
            studentId: student._id
        });

        return res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {
        logger.error("Login error", {
            error: error.message
        });

        return res.status(500).json({
            message: "Login failed"
        });
    }
};

// LOGOUT student
export const logoutStudent = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        logger.info("Student logged out");

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        logger.error("Logout error", {
            error: error.message
        });

        return res.status(500).json({
            message: "Logout failed"
        });
    }
};

// GET student profile
export const getProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student profile fetched", {
            studentId: student._id
        });

        return res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        logger.error("Profile error", {
            error: error.message
        });

        return res.status(500).json({
            message: "Unable to fetch profile"
        });
    }
};

// Check whether email already exists
const emailAlreadyRegistered = async (email) => {
    if (typeof email !== "string" || !email.trim()) {
        return false;
    }

    return Boolean(
        await Student.exists({
            email: email.trim().toLowerCase()
        })
    );
};

// Handle database errors
const handleWriteError = (res, error, fallbackStatus = 500) => {
    if (error.code === 11000) {
        return res.status(409).json({
            message: "Email address is already registered"
        });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({
            message: error.message
        });
    }

    return res.status(fallbackStatus).json({
        message: error.message
    });
};

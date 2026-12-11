
import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Student from "../model/Student.js";

// Fix MongoDB Atlas DNS resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectTestDB = async () => {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error("MONGO_URI is missing");
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing");
    }

    await mongoose.connect(mongoURI);

    console.log("Atlas Test Database Connected");
};

// Clear students instead of dropping the entire database
export const clearTestDB = async () => {
    if (mongoose.connection.readyState === 1) {
        await Student.deleteMany({});
    }
};

// Create admin with hashed password
export const createTestAdmin = async () => {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    const admin = await Student.create({
        name: "Test Admin",
        email: "admin@test.com",
        department: "Computer Science",
        age: 25,
        password: hashedPassword,
        role: "admin"
    });

    return admin;
};

export const closeTestDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }

    console.log("Test database disconnected");
};

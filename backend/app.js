
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import aiRouter from "./route/aiRouter.js";

const app = express();

// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5174",
    credentials: true
}));

// Read JSON data
app.use(express.json());

app.use(cookieParser());

// Security headers
app.use(helmet());

// Routes
app.use("/api/ai", aiRouter);
app.use("/api/students", studentRouter);

// Simple API route
app.get("/api/student", (req, res) => {
    res.status(200).json({
        message: "Hello, Students!"
    });
});

// Test error route
app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
        
    });
});


// Error handling middleware
app.use(errorHandler);

export default app;

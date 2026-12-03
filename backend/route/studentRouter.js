import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    getProfile
} from "../controller/studentController.js ";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/", getStudents);

router.post("/", upload.single("file"), validateSchema, addStudent);
router.post("/register", upload.single("file"), registerStudent);
router.post("/login",loginStudent);
router.get("/profile",authMiddleware,getProfile);
router.get("/:id", getStudent);

router.put("/:id",validateSchema, updateStudent);

router.delete("/:id", deleteStudent);



router.post("/upload", upload.single("file"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    }

    try {
        const result = await uploadToCloudinary(req.file.buffer);
        return res.status(200).json({
            message: "File uploaded successfully",
            imageUrl: result.secure_url,
            imagePublicId: result.public_id
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Cloudinary upload failed"
        });
    }
});

export default router;


import express from "express";

import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    logoutStudent,
    getProfile
} from "../controller/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// REGISTER student
router.post(
    "/register",
    upload.single("file"),
    registerStudent
);

// LOGIN student
router.post("/login", loginStudent);

// LOGOUT student
router.post("/logout", logoutStudent);

// GET student profile
router.get(
    "/profile",
    authMiddleware,
    getProfile
 );
//router.post("/",addStudent);
 // router.get("/",getStudents);
//router.put("/:id",updateStudent);
// router.delete("/:id",deleteStudent);
//router.get("/:id",getStudent);
//router.get("/:id",getProfile);

// UPLOAD image
router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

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

// // ADD student - Admin only

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    addStudent
);


// // GET all students
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "student"),
    getStudents
);


// // GET one student
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "student"),
    getStudent
);

// // UPDATE student - Admin only
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    validateSchema,
    updateStudent
);

// // DELETE student - Admin only
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudent
);

export default router;

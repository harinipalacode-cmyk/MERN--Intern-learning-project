
import path from "node:path";
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const allowed = [
        ".jpeg",
        ".jpg",
        ".png",
        ".gif",
        ".webp",
        ".avif"
    ];

    const extension = path.extname(file.originalname).toLowerCase();

    if (
        file.mimetype.startsWith("image/") &&
        allowed.includes(extension)
    ) {
        cb(null, true);
    } else {
        cb(new Error(
            "Only JPEG, PNG, GIF, WebP and AVIF images are allowed"
        ));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export default upload;

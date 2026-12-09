
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {

        // Get cookies from frontend
        const cookieHeader = socket.handshake.headers.cookie || "";

        // Get token from cookie
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];

        if (!token) {
            return console.log("Authentication required");
        }

        // Verify JWT token
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        // Store user details
        socket.user = decoded;

        next();

    } catch (error) {
        console.log("Socket authentication error:", error.message);
        next(new Error("Invalid token"));
    }
};

export default socketAuth;

import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next) => {

     // get token from cookie

     const token = req.cookies.token;

     if(!token){
        return res.status(401).json({
            message: "Please login first"
        });
     }

     try{
        // verify JWT  the token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET 
        );

        // store the student information

        req.user = decoded;

        next();
     }catch(error){
        res.status(401).json({
            message:"Invalid token"
        });
     }
};
export default authMiddleware;
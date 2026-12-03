import express from "express";  // FOR ROUTING PURPOSE 
import helmet from "helmet" ;   // FOR SECURITY PURPOSE
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app=express();

app.use(cookieParser());
app.use(express.json());  // read json data from request body
app.use(helmet());  
app.use(cors({
    origin: "http://localhost:5173",
     credentials: true
}));
app.use("/api/students",studentRouter);


//simple api route

app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api routes"
    });
});

// app.get("/api/test",(req,res,next)=>{
//     next(new Error("demo error") )
// })
app.use(errorHandler);
export default app;
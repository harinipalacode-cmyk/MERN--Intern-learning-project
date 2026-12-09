import dns from "node:dns";
import mongoose from "mongoose";
dns.setServers(["8.8.8.8","8.8.4.4"]);

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Atlas connected successfully");
    }catch(error){
        console.log("Database connection failed");
        console.log(error.message);

        throw error;
    }
}

export default connectDB; 
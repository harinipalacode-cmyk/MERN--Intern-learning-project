import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    },

    department:{
        type:String,
        required:true,
        trim:true
    },

    age:{
        type:Number,
        min:18,
        max:50,
        required:true
    },

    imageUrl:{
        type:String,
        default:""
    },

    imagePublicId:{
        type:String,
        default:""
    },

    password:{
        type:String,
        select:false
    },

    role:{
        type:String,
        enum:["admin","student"],
        default:"student"
    }
  
})

const Student = mongoose.model("Student",studentSchema);
export default Student;
import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/,"");

const studentSchema =z.object({
    name: z.coerce
    .string()
    .min(3,"must be at least 3 characters long")
    .max(20,"must be at most 20 characters long")
    .trim()
    .regex(/^[A-Za-z\s]+$/, "Invalid Name")
    .transform(clean),

    email: z
    .string()
    .email("Enter valid email")
    .trim()
    .toLowerCase()
    .transform(clean),

     age : z.coerce
     .number({message:"Age must be a number"})
     .int("Age must be a whole number")
     .min(16,"Minimum age is 16")
     .max(60,"Maximum age is 60"),

     course: z.enum(["CSE","IT","ECE","MECH"],{message:"Select a course"}),
    
});
export default studentSchema
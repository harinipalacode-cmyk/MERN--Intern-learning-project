import Student from "../model/Student.js ";  // importing from different folder, hence we use this [..]

//get all student
export const getStudents = async(req,res)=>{
    const students = await Student.find();
    res.json(students);

}

// get single student
export const addStudent = async(req,res)=>{
    const student = await Student.insertOne(req.body);
    res.status(201).json(student);
}

//get one student data
export const getStudent = async(req,res)=>{
   const student = await Student.findById(req.params.id);
   if(!student){
     return res.status(404).json({
        "message":"student not found"
       })
   }
    res.status(200).json(student);
}

//update student 
export const updateStudent = async(req,res)=>{
   const student = await Student.findByIdAndUpdate(
    req.params.id,req.body
   )

   if(!student){
    return  res.status(404).json({
        "message":"Student not found"
    })
   }
   res.status(201).json(student);
}

//delete one student
export const deleteStudent = async(req,res)=>{
    const student =await Student.findByIdAndDelete(
        req.params.id
    )

    if(!student){
        return res.status(404).json({
             "message":"Student not found"
        })
    }

    res.status(200).json(student);
}

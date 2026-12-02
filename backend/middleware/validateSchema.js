function validateSchema(req,res,next){
    const {name,email,department,age}=req.body;
    const studentAge = Number(age);
    if(typeof name !== "string" || typeof email !=="string" || typeof department !=="string" || age===undefined || age===""){
        return res.status(400).json({
            message:"invalid input"
        })
    }

    if(name.trim() === "" || email.trim() === "" || department.trim() === "" || !Number.isInteger(studentAge) || studentAge < 18 || studentAge > 50){
        return res.status(400).json({
            message:"invalid input"
        })
    }
    req.body.age = studentAge;
    next();
}

export default validateSchema;
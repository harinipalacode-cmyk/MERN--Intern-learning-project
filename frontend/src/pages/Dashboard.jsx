import Studentcard from "../components/Studentcard"
import {Button} from "@/components/ui/button"
import StudentForm from "@/components/StudentForm"
import StudentDetails from "@/components/StudentDetails"
import {useState,useEffect} from "react"


function Dashboard(){

    const[students,setStudents]=useState([]);

    useEffect(()=>{
        document.title =  "Students count"+students.length
    },[students])

    const addStudents=(student)=>{
        setStudents([...students,student])
    }

    return (
        // <div className="flex-1 bg-gray-100 p-6">
        //     <h2 className="mb-5 text-2xl font-bold">
        //         Dashboard
        //     </h2>
        //     <div className="grid grid-cols-3 gap-4 shadow">
        //        <Studentcard 
        //           Name="John Doe" 
        //           rollno="27"
        //         />
        //        <Studentcard 
        //           Name="Don" 
        //           rollno="37"
        //         />
        //        <Studentcard 
        //           Name="Motu" 
        //           rollno="47"
        //         />
        //     </div>
        //     <Studentcard/>
        //     <Button>Add Student</Button>
        // </div>
        <>
           <h1>DashBoard</h1>
           <p> Students count:{students.length}</p>
           <StudentForm addOn={addStudents}/>
           <>
           {students.map((s,index)=>(
              <StudentDetails key = {index}{...s}/>
           )
           )}
           </>
        </>
        
    )
}

export default Dashboard
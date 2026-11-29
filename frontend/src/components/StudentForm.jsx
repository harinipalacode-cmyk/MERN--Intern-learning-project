import {useForm}from "react-hook-form"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import studentSchema from "@/lib/studentSchema"
import { Button } from "@base-ui/react"

const StudentForm = ({addOn}) => {
    const{
    register,
    reset,
    handleSubmit,
    formState: {errors},
    } = useForm({resolver: zodResolver(studentSchema)
})

  const submit=(data) => {
       addOn(data);
       reset();
    }
  return (
        <div className="border p-4 h-100 rounded-md shadow-md m-15 bg-yellow-100">
            <form onSubmit={handleSubmit(submit)}>
                     <input className="border p-1 h-10 rounded-md bg-yellow-400 shadow-md m-2 text-black-500 text-center" {...register("name")} placeholder="enter name"/>
                     <p className="text-red-500">{errors.name?.message}</p>
                   
                     <input className="border p-1 h-10 rounded-md bg-yellow-400 shadow-md m-2 text-black-500 text-center" {...register("email")} placeholder="enter email"/>
                     <p className="text-red-500">{errors.email?.message}</p>
                     
                     <input className="border p-1 h-10 rounded-md bg-yellow-400 shadow-md m-2 text-black-500 text-center" {...register("age")} placeholder="enter age"/>
                     <p className="text-red-500">{errors.age?.message}</p>  
                      
                     <select className="border p-1 h-10 rounded-md bg-yellow-400 shadow-md m-2  text-black-500 text-center" {...register("course")}>
                        <option className="text-black-500" >Select Course</option>
                        <option>IT</option>
                        <option>CSE</option>
                        <option>ECE</option>
                        <option>MECH</option>
                     </select>
                     <p className="text-red-500">{errors.course?.message}</p> 
                     <Button type="submit">Submit</Button>                                         
            </form>
               
        </div>
  )
}

export default StudentForm
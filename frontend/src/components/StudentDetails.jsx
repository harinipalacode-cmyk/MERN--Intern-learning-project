import React from 'react'

const StudentDetails = ({ name, email, age, course }) => {
  return (
    <div className='flex flex-col gap-2'>
       <h3>{name}</h3>
       <p>{email}</p>
       <p>Age: {age}</p>
       <p>Course: {course}</p>
    </div>
  )
}

export default StudentDetails
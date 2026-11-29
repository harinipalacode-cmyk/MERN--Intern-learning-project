import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';

const UserInput = () => {
    const [Name,setName] = useState("");
    useEffect(()=>{
      console.log("Changing",Name)
    },[Name])


  return (
    <div>
        <h3>User Input</h3>
        <input 
          type = "text"
          value={Name}
          onChange={(t)=>{setName(t.target.value)}}
          placeholder='Please enter the value'
        ></input>
        <p>Welcome {Name}</p>
    </div>
  )
}

export default UserInput
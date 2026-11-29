function Studentcard(props){
  return (
    <div>
         <h1 className="text-lg font-bold ">
          {props.Name}
        </h1>
         <p className="mt-2 text-3xl text-blue-660">
          {props.rollno}
         </p>
         
    </div>
  )
}

export default Studentcard
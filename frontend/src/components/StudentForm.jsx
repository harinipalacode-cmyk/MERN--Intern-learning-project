import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import studentSchema from "@/lib/studentSchema"

const StudentForm = ({ addOn }) => {

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema)
  })

  const submit = (data) => {
    addOn(data)
    reset()
  }

  return (
    <div className="max-w-lg mx-auto my-10 p-8 bg-white rounded-2xl shadow-lg border border-violet-100">

      {/* Heading */}
      <div className="text-center mb-7">
        <div className="text-4xl mb-3">🎓</div>

        <h2 className="text-2xl font-bold text-violet-800">
          Student Registration
        </h2>

        <p className="text-gray-500 text-sm mt-2">
          Enter student details to register
        </p>
      </div>

      <form onSubmit={handleSubmit(submit)}>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Student Name
          </label>

          <input
            {...register("name")}
            placeholder="Enter student name"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.name?.message}
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Email Address
          </label>

          <input
            type="email"
            {...register("email")}
            placeholder="Enter email address"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.email?.message}
          </p>
        </div>

        {/* Age */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Age
          </label>

          <input
            type="number"
            {...register("age")}
            placeholder="Enter age"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.age?.message}
          </p>
        </div>

        {/* Course */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Select Course
          </label>

          <select
            {...register("course")}
            className="w-full border border-gray-300 rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="">Select Course</option>
            <option value="IT">IT</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
          </select>

          <p className="text-red-500 text-sm mt-1">
            {errors.course?.message}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-violet-700 hover:bg-violet-800 text-white font-bold py-3 rounded-lg shadow-md transition duration-300"
        >
          Register Student
        </button>

      </form>
    </div>
  )
}

export default StudentForm
import { useState, useEffect } from 'react'

const UserInput = () => {

  const [Name, setName] = useState("")

  useEffect(() => {
    console.log("Changing", Name)
  }, [Name])

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-5">

      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-lg border border-violet-100">

        {/* Icon */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">
            👋
          </div>

          <h2 className="text-2xl font-bold text-violet-800">
            User Input
          </h2>

          <p className="text-gray-500 mt-2">
            Enter your name to get a personalized welcome message.
          </p>
        </div>

        {/* Input */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Your Name
          </label>

          <input
            type="text"
            value={Name}
            onChange={(t) => setName(t.target.value)}
            placeholder="Please enter your name"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
          />
        </div>

        {/* Welcome Message */}
        <div className="mt-6 bg-violet-50 border border-violet-100 rounded-xl p-5 text-center">

          {Name.trim() ? (
            <h3 className="text-xl font-bold text-violet-800">
              Welcome, {Name}! 🎉
            </h3>
          ) : (
            <p className="text-gray-500">
              Your welcome message will appear here.
            </p>
          )}

        </div>

        {/* Clear Button */}
        <button
          onClick={() => setName("")}
          className="w-full mt-5 bg-violet-700 hover:bg-violet-800 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Clear
        </button>

      </div>

    </div>
  )
}

export default UserInput
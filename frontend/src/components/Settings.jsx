import { useState } from 'react'

const Settings = () => {

  const [name, setName] = useState('Admin')
  const [email, setEmail] = useState('admin@gmail.com')
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800">
        Settings
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Manage your account and application preferences.
      </p>

      {/* Profile Settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">

        <h2 className="text-xl font-bold text-violet-800 mb-5">
          👤 Profile Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-400"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-violet-400"
            />
          </div>

        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">

        <h2 className="text-xl font-bold text-violet-800 mb-5">
          ⚙️ Preferences
        </h2>

        <div className="flex justify-between items-center py-4 border-b">

          <div>
            <h3 className="font-semibold text-gray-800">
              Notifications
            </h3>

            <p className="text-sm text-gray-500">
              Enable or disable notifications.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-violet-600"
          />

        </div>

        <div className="flex justify-between items-center py-4">

          <div>
            <h3 className="font-semibold text-gray-800">
              Dark Mode
            </h3>

            <p className="text-sm text-gray-500">
              Enable or disable dark mode preference.
            </p>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
            className="w-5 h-5 accent-violet-600"
          />

        </div>

      </div>

      {/* Account Information */}
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">

        <h2 className="text-xl font-bold text-violet-800 mb-4">
          🔒 Account Information
        </h2>

        <p className="text-gray-600">
          Account Type: <span className="font-semibold">Administrator</span>
        </p>

        <p className="text-gray-600 mt-2">
          Application: <span className="font-semibold">Student Management System</span>
        </p>

      </div>

      {/* Save Button */}
      <div className="flex justify-end">

        <button
          onClick={() => alert('Settings saved successfully!')}
          className="bg-violet-700 hover:bg-violet-800 text-white px-8 py-3 rounded-lg font-semibold shadow-md transition"
        >
          Save Settings
        </button>

      </div>

    </div>
  )
}

export default Settings
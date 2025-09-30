
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import {  ChevronDownIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

const Topbar = ({ logoutUser, toggleSidebar }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const name = localStorage.getItem("name")
  const userId = localStorage.getItem("userId")
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:2000/user/${userId}`)
        setUser(res.data)
      } catch (err) {
        console.error("Error fetching user:", err)
      }
    }
    if (userId) fetchUser()
  }, [userId])

  return (
    <header className="w-full bg-[#F2F2F2] shadow sticky top-0 z-20">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-2">
        {/* Mobile menu button (hamburger) */}
        <button className="md:hidden p-2" onClick={toggleSidebar}>
          <Bars3Icon className="h-6 w-6 text-gray-600" />
        </button>

        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>

        <div className="flex items-center space-x-4">
        

          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100"
            >
              <img
                src={user?.logo ? `http://localhost:2000/uploads/${user.logo}` : "/defaultUser.png"}
                alt="User"
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="sm:text-sm  text-gray-800 lg:text-lg font-bold hover:text-yellow-500 cursor-pointer transition-all duration-400">
                {name}
              </span>
              <ChevronDownIcon className="h-5 w-5 text-gray-600 hover:text-yellow-500 cursor-pointer transition-all duration-400" />
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#F2F2F2] rounded shadow-lg z-50">
                <Link
                  to="/exhibitorsDashboard/profile"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-black hover:text-white transition-all duration-500"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    setUserMenuOpen(false)
                    logoutUser()
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-black hover:text-white transition-all duration-500"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar

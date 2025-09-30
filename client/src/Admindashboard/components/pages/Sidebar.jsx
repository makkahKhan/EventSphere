



import React, { useState } from 'react'
import { BsChevronDown } from 'react-icons/bs'
import {
  HomeIcon,
  CalendarIcon,
  UsersIcon,
  ClipboardIcon,
  CubeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChatBubbleOvalLeftEllipsisIcon
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { useUnreadCounts } from '../../../hooks/useUnreadCounts'

const Sidebar = ({ collapsed, toggle, closeSidebar }) => {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { messageCounts, setSelectedUserId } = useUnreadCounts()
  const totalUnread = Object.values(messageCounts).reduce((sum, c) => sum + (c || 0), 0)

  const toggleDropdown = (name) => {
    setActiveDropdown(prev => (prev === name ? null : name))
  }

  const handleNavClick = () => {
    setActiveDropdown(null)
  }

  return (
    <aside
      className={`flex flex-col bg-[#F2F2F2] h-full overflow-y-auto`}
    >
      {/* Collapse Button */}
      <button
        onClick={toggle}
        className="p-2 text-black hover:text-yellow-500 transition"
      >
        {collapsed ? (
          <ChevronRightIcon className="w-6 h-6" />
        ) : (
          <ChevronLeftIcon className="w-6 h-6" />
        )}
      </button>

      {/* Sidebar Header */}
      {!collapsed && (
        <div className="px-4 py-2 mt-4 text-xl font-bold text-gray-600">
          Dashboard
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 space-y-2 mt-5">
        <Link
          to="/dashboard"
          onClick={handleNavClick}
          className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
        >
          <HomeIcon className="w-6 h-6 text-yellow-500" />
          {!collapsed && <span className="text-[18px]">Home</span>}
        </Link>

        <div>
          <button
            className="flex w-full items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
            onClick={() => toggleDropdown('expo')}
          >
            <CalendarIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left text-[18px]">Expo Management</span>
                <BsChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    activeDropdown === 'expo' ? 'rotate-180' : ''
                  }`}
                />
              </>
            )}
          </button>
          {!collapsed && activeDropdown === 'expo' && (
            <div className="ml-8 flex flex-col space-y-1">
              <Link
                to="addExpoDetails"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <ClipboardIcon className="w-5 h-5 text-yellow-500" />
                <span>Create Expo Event</span>
              </Link>
              <Link
                to="viewExpoDetails"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <ClipboardIcon className="w-5 h-5 text-yellow-500" />
                <span>View Expo Events</span>
              </Link>
            </div>
          )}
        </div>

        <div>
          <button
            className="flex w-full items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
            onClick={() => toggleDropdown('schedule')}
          >
            <CalendarIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left text-[18px]">Schedule Management</span>
                <BsChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    activeDropdown === 'schedule' ? 'rotate-180' : ''
                  }`}
                />
              </>
            )}
          </button>
          {!collapsed && activeDropdown === 'schedule' && (
            <div className="ml-8 flex flex-col space-y-1">
              <Link
                to="eventSchedule"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <ClipboardIcon className="w-5 h-5 text-yellow-500" />
                <span>Create Event Schedule</span>
              </Link>
              <Link
                to="viewSchedule"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <ClipboardIcon className="w-5 h-5 text-yellow-500" />
                <span>View Event Schedule</span>
              </Link>
            </div>
          )}
        </div>

        <div>
          <button
            className="flex w-full items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
            onClick={() => toggleDropdown('booth')}
          >
            <CubeIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left text-[18px]">Booth Management</span>
                <BsChevronDown
                  className={`w-4 h-4 transform transition-transform ${
                    activeDropdown === 'booth' ? 'rotate-180' : ''
                  }`}
                />
              </>
            )}
          </button>
          {!collapsed && activeDropdown === 'booth' && (
            <div className="ml-8 flex flex-col space-y-1">
              <Link
                to="addbooth"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <UsersIcon className="w-5 h-5 text-yellow-500" />
                <span>Add Booth</span>
              </Link>
              <Link
                to="viewbooth"
                onClick={handleNavClick}
                className="flex items-center p-2 space-x-3 rounded text-[18px] transition-all duration-500 hover:bg-black hover:text-white"
              >
                <UsersIcon className="w-5 h-5 text-yellow-500" />
                <span>View Booth</span>
              </Link>
            </div>
          )}
        </div>

        {/* Other links */}
        <Link
          to="application"
          onClick={handleNavClick}
          className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
        >
          <UsersIcon className="w-6 h-6 text-yellow-500" />
          {!collapsed && <span className="text-[18px]">Exhibitor Applications</span>}
        </Link>

        <Link
          to="RegisterExhibitors"
          onClick={handleNavClick}
          className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
        >
          <UsersIcon className="w-6 h-6 text-yellow-500" />
          {!collapsed && <span className="text-[18px]">Register Exhibitor</span>}
        </Link>
          <Link
            to="chat"
            className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white relative"
            onClick={() => setSelectedUserId(null)}
          >
            <ChatBubbleOvalLeftEllipsisIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && <span className="text-[18px]">ChatApp</span>}
            {totalUnread > 0 && !collapsed && (
              <span className="absolute right-4 bg-red-500 text-white rounded-full text-xs px-2">
                {totalUnread}
              </span>
            )}
          </Link>
      

      </nav>
    </aside>
  )
}

export default Sidebar

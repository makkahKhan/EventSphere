

import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Outlet } from 'react-router-dom'

const AdminDashboardLayout = ({ logoutUser }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)  // mobile sidebar visibility
  const [collapsed, setCollapsed] = useState(true)       // your desktop collapse logic, if used

  // close sidebar on resize if width becomes large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* Overlay for mobile when sidebar open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gyay-100 bg-opacity-20 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar container (slides in / out on mobile) */}
      <div
        className={`
          fixed inset-y-0 left-0 z-40 flex flex-col bg-white shadow-lg
          transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
          ${collapsed ? 'w-16' : 'w-64'}
        `}
      >
        <Sidebar
          collapsed={collapsed}
          toggle={() => setCollapsed(!collapsed)}
          closeSidebar={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main content */}
      <div className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? 'md:ml-16' : 'md:ml-64'}`}>
        <Topbar
          logoutUser={logoutUser}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 overflow-auto bg-gray-50 p-4">
          <Outlet />
        </main>
      </div>

    </div>
  )
}

export default AdminDashboardLayout

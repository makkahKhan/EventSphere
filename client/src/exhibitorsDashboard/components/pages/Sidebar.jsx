import React, { useState } from "react";
import { BsChevronDown } from "react-icons/bs";
import {
  HomeIcon,
  UserIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  ClipboardDocumentListIcon,
  ClipboardIcon,
  PlusCircleIcon,
  EyeIcon,
  ChevronRightIcon,
  ChevronLeftIcon
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useUnreadCounts } from "../../../hooks/useUnreadCounts";

const Sidebar = ({ collapsed, toggle }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { messageCounts, setSelectedUserId } = useUnreadCounts();
  const totalUnread = Object.values(messageCounts).reduce(
    (sum, c) => sum + (c || 0),
    0
  );


  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };
   const handleNavClick = () => {
    // close the sidebar on mobile, if provided
    // also close any open dropdown
    setActiveDropdown(null)
  }

  return (
    <div className="flex h-screen">
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex flex-col bg-[#F2F2F2] shadow-lg transition-all duration-300 
        ${collapsed ? "w-16" : "w-64"}`}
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
          <div className="px-4 py-2 text-xl font-bold mt-4 text-gray-600">
            Dashboard
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-2 space-y-2 overflow-y-auto mt-5">
          {/* Home */}
          <Link
            to="/exhibitorsDashboard"
            
            className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
          >
            <HomeIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && <span className="text-[18px]">Home</span>}
          </Link>

          {/* Expo Application */}
          <div>
            <button
              className="flex w-full items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
              onClick={() => toggleDropdown("expo")}
            >
              <ClipboardDocumentListIcon className="w-6 h-6 text-yellow-500" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left text-[18px]">
                    Expo Application
                  </span>
                  <BsChevronDown
                    className={`w-4 h-4 transform transition-transform ${
                      activeDropdown === "expo" ? "rotate-180" : ""
                    }`}
                  />
                </>
              )}
            </button>
            {!collapsed && activeDropdown === "expo" && (
              <div className="ml-8 flex flex-col space-y-1">
                <Link
                  to="addApplication"
                   onClick={handleNavClick}
                  className="flex items-center space-x-2 p-2 rounded text-[16px] transition-all duration-500 hover:bg-black hover:text-white"
                >
                  <PlusCircleIcon className="w-5 h-5 text-yellow-500" />
                  <span>Apply Application</span>
                </Link>
                <Link
                  to="myApplication"
                   onClick={handleNavClick}
                  className="flex items-center space-x-2 p-2 rounded text-[16px] transition-all duration-500 hover:bg-black hover:text-white"
                >
                  <EyeIcon className="w-5 h-5 text-yellow-500" />
                  <span>View Application</span>
                </Link>
              </div>
            )}
          </div>
        
          {/* Profile */}
          <Link
            to="profile"
            className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
          >
            <UserIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && <span className="text-[18px]">Profile</span>}
          </Link>

          {/* Booth Management */}
          <Link
            to="boothManagement"
            className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white"
          >
            <ClipboardIcon className="w-6 h-6 text-yellow-500" />
            {!collapsed && <span className="text-[18px]">Booth Management</span>}
          </Link>

          {/* Chat */}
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

            <Link
            to="allEvents"
            className="flex items-center p-2 space-x-3 rounded transition-all duration-500 hover:bg-black hover:text-white relative"
        
          >

            <ClipboardIcon  className="w-6 h-6 text-yellow-500" />
            {!collapsed && <span className="text-[18px]">All Events</span>}
          
          </Link>
        </nav>
      </aside>
    </div>
  );
};

export default Sidebar;

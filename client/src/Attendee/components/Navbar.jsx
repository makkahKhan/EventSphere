
// src/components/Navbar.jsx
import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BsChatDots } from "react-icons/bs";
import { useUnreadCounts } from '../../hooks/useUnreadCounts';
const Navbar = ({ logoutUser }) => {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(!open);
  const { messageCounts, setSelectedUserId } = useUnreadCounts();
  const totalUnread = Object.values(messageCounts).reduce((sum, c) => sum + (c || 0), 0);


  const userString = localStorage.getItem("user");
  let user = null;
  try {
    user = userString ? JSON.parse(userString) : null;
  } catch (e) {
    user = null;
  }

  const role = user?.role;
  const name = user?.name;
  const isLoggedIn = !!user;

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  // Define which routes are considered public (attendee side)
  const publicPaths = [
    "/",
    "/about",
    "/events",
    "/exhibitors",
    "/schedule",
    "/feedback",
    "/event/:id",
    "/login",
    "/register"
  ];
  const isPublicRoute =
  publicPaths.includes(location.pathname) ||
  location.pathname.startsWith("/event/") ||     //  /event/:id
  location.pathname.startsWith("/exhibitor/"); 

  return (
    <nav className="bg-neutral text-white shadow-md sticky top-0 z-50">
      <div className="mx-auto px-sm:px-6 lg:px-8">
        <div className="flex justify-between h-22 items-center">
          {/* Left logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-3xl font-bold text-amber-400">
              EventSphere.
            </Link>
          </div>

          {/* Center menu items (desktop) */}
          <div className="hidden lg:flex flex-1 justify-center space-x-6">
            <Link
              to="/"
              className={`font-medium text-lg ${location.pathname === "/" ? "text-amber-400" : "hover:text-amber-400"
                }`}
            >
              Home
            </Link>
            {/* <Link to="/" className="hover:text-amber-400 font-medium text-lg">Home</Link> */}

            <Link to="/about"
              className={`font-medium text-lg ${location.pathname === "/about" ? "text-amber-400" : "hover:text-amber-400"
                }`}>  About</Link>
            <Link to="/events"
              className={`font-medium text-lg ${location.pathname === "/events" ? "text-amber-400" : "hover:text-amber-400"
                }`}>            Events</Link>
            <Link to="/exhibitors"
              className={`font-medium text-lg ${location.pathname === "/exhibitors" ? "text-amber-400" : "hover:text-amber-400"
                }`}>            Exhibitors</Link>
            <Link to="/schedule"
              className={`font-medium text-lg ${location.pathname === "/schedule" ? "text-amber-400" : "hover:text-amber-400"
                }`}>              Schedule</Link>
            <Link to="/feedback"
              className={`font-medium text-lg ${location.pathname === "/feedback" ? "text-amber-400" : "hover:text-amber-400"
                }`}> Feedback</Link>

            {/* If user is admin or exhibitor, show Dashboard link */}

          </div>

          {/* Right side (login / user info) */}
          <div className="hidden lg:flex items-center space-x-4">

            {isLoggedIn && (role === "organizer" || role === "exhibitor") && (

              <>


                <Link
                  to={role === "exhibitor" ? "/exhibitorsDashboard" : "/dashboard"}
                  className="hover:text-amber-400 font-medium text-lg btn "
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-3 py-1 rounded btn bg-amber-500 text-white hover:bg-amber-600 font-medium text-lg"
                >
                  Logout
                </button>
              </>
            )}

            {/* 2) if admin/exhibitor and not on public route (dashboard pages), show name + logout */}
            {isLoggedIn && (role === "organizer" || role === "exhibitor") && !isPublicRoute && (
              <>
                <span className="text-amber-400 font-medium text-lg">{name}</span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-600 font-medium text-lg"
                >
                  Logout
                </button>
              </>
            )}

            {/* 3) if attendee */}
            {isLoggedIn && role === "attendee" && (
              <>
                <span className="text-amber-400 font-medium text-lg">{name}</span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-600 font-medium text-lg"
                >
                  Logout
                </button>

                <Link
                  to="/chat"
                  className="flex items-center p-2 space-x-2 rounded transition-all duration-500 hover:bg-black hover:text-white relative"
                  onClick={() => {
                    setSelectedUserId(null); // reset selected user
                  }}
                >
                  <BsChatDots className="w-6 h-6 text-yellow-500" />
                  {totalUnread > 0 && (
                    <span className="absolute right-0 top-0 bg-red-500 text-white rounded-full text-xs px-2">
                      {totalUnread}
                    </span>
                  )}
                </Link>
              </>
            )}

            {/* 4) if not logged in */}
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1 bg-amber-400 text-gray-800 rounded hover:bg-amber-500 font-medium text-lg"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1 bg-amber-400 text-gray-800 rounded hover:bg-amber-500 font-medium text-lg"
                >
                  Register
                </Link>
              </>
            )}

          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center">
            <button onClick={toggleMenu}>
              {open ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-gray-800 px-4 py-4 space-y-3">
          <Link to="/"
            className={`font-medium text-lg ${location.pathname === "/" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}> Home</Link> 
          <Link to="/about"
            className={`font-medium text-lg ${location.pathname === "/about" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}>              About</Link>
          <Link to="/events"
            className={`font-medium text-lg ${location.pathname === "/events" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}>            Events</Link>
          <Link to="/exhibitors"
            className={`font-medium text-lg ${location.pathname === "/exhibitors" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}>              Exhibitors</Link>
          <Link to="/schedule"
            className={`font-medium text-lg ${location.pathname === "/schedule" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}>              Schedule</Link>
          <Link to="/feedback"
            className={`font-medium text-lg ${location.pathname === "/feedback" ? "block hover:text-amber-400 font-medium text-lg text-amber-400" : "block hover:text-amber-400 font-medium text-lg"
              }`}>  Feedback</Link>
           
           <div>
            {isLoggedIn && (role === "organizer" || role === "exhibitor") && (
           
            <>

              <button 
                onClick={handleLogout}
                className="px-3 py-1 mt-3 mb-3 rounded btn bg-amber-500 text-white hover:bg-amber-600 font-medium text-lg"
              >
                Logout
              </button>
              <br />
              <Link
                to={role === "exhibitor" ? "/exhibitorsDashboard" : "/dashboard"}
                className="hover:text-amber-400 font-medium text-lg btn "
              >
                Dashboard
              </Link>


            </>
          )}


          {/* 3) if attendee */}
          {isLoggedIn && role === "attendee" && (
            <>
               <Link
                to="/chat"
                className="flex items-center p-2 space-x-2 rounded transition-all duration-500 hover:bg-black hover:text-white relative"
                onClick={() => {
                  setSelectedUserId(null); // reset selected user
                }}
              >
                <BsChatDots className="w-6 h-6 text-yellow-500" />
                {totalUnread > 0 && (
                  <span className="absolute right-0 top-0 bg-red-500 text-white rounded-full text-xs px-2">
                    {totalUnread}
                  </span>
                )}
              </Link>
              <span className="text-amber-400 font-medium ">{name}</span>
              <br />
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded bg-amber-500 mt-3 hover:bg-amber-600 font-medium text-lg"
              >
                Logout
              </button>

           
            </>
          )}

          {/* 4) if not logged in */}
          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                className="px-3 py-1 bg-amber-400 text-white btn  rounded hover:bg-amber-500 font-medium text-lg"
              >
                Login
              </Link>
              <br />
              <Link
                to="/register"
                className="px-3 py-1 bg-amber-400 text-white btn  rounded hover:bg-amber-500 font-medium text-lg"
              >
                Register
              </Link>
            </>
          )}

           </div>
          


        </div>
      )}
    </nav>
  );
};

export default Navbar;

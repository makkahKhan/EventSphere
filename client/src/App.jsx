import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; 
//public pages
import Home from './Attendee/components/pages/Home';
import AppLayout from './Attendee/components/pages/AppLayout';
import Registeration from './pages/Registeration';
import Login from './pages/Login';
import About from './Attendee/components/pages/About'
import EventList from './Attendee/components/pages/EventList';
import EventSchedule from './Attendee/components/pages/EventSchedule';
import EventDetails from './Attendee/components/pages/EventDetails';
import ExhibitorList from './Attendee/components/pages/ExhibitorList';
import ExhibitorProfile from './Attendee/components/pages/ExhibitorProfile';
import AttendeeChat from './Attendee/components/pages/AttendeeChat'

//AdminDashboard pages
import AdminDashboardLayout from './Admindashboard/components/pages/AdminDashboardLayout';
import AdminSidebar from './Admindashboard/components/pages/Sidebar';
import AdminTopbar from './Admindashboard/components/pages/Topbar';
import AddExpoDetails from './Admindashboard/components/pages/AddExpoDetails';
import ViewExpoDetails from './Admindashboard/components/pages/ViewExpoDetails';
import EditExpoDetails from './Admindashboard/components/pages/EditExpoDetails';
import AddEventSchedule from './Admindashboard/components/pages/AddEventSchedule';
import ViewEventSchedule from './Admindashboard/components/pages/ViewEventSchedule';
import AssignBooth from './Admindashboard/components/pages/AssignBooth';
import ViewAssignBooth from './Admindashboard/components/pages/ViewAssignBooth';
import ExhibitorApplication from './Admindashboard/components/pages/ExhibitorApplication';
import AdminChat from './Admindashboard/components/pages/AdminChat';
import RegisterExhibitor from './Admindashboard/components/pages/RegisterExhibitor';
import Main from './Admindashboard/components/pages/Main';

//Exhibitor DASHBOARD pages
import ExhibitorDashboardLayout from './exhibitorsDashboard/components/pages/ExhibitorDashboardLayout';
import ExhibitorSidebar from './exhibitorsDashboard/components/pages/Sidebar';
import ExhibitorTopbar from './exhibitorsDashboard/components/pages/Topbar';
import AddExhibitorApplication from './exhibitorsDashboard/components/pages/AddExhibitorApplication';
import MyApplication from './exhibitorsDashboard/components/pages/MyApplication'
import Profile from './exhibitorsDashboard/components/pages/Profile';
import Feedback from './Attendee/components/pages/Feedback';
import RequireAuth from './pages/RequireAuth'
import ExhibitorBooth from './exhibitorsDashboard/components/pages/ExhibitorBooth';
import ExhibitorChat from './exhibitorsDashboard/components/pages/ExhibitorChat';
import ExhibitorHome from './exhibitorsDashboard/components/pages/ExhibitorHome';
import AllEvent from './exhibitorsDashboard/components/pages/AllEvent';
import ScrollToTop from './pages/ScrollToTop';
import MeProfile from './Admindashboard/components/pages/MeProfile';

const App = () => {
  // ✅ Safe parse of user from localStorage
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Invalid user data in localStorage:", error);
      return null;
    }
  });

  // ✅ Save user on login
  const loginUser = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("userId", data._id);
    localStorage.setItem("role", data.role);
    setUser(data);
  };

  // ✅ Clear user on logout
  const logoutUser = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    setUser(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <Routes>

        {/* Public routes */}
        <Route
          path="/"
          element={<AppLayout logoutUser={logoutUser} />} >
          <Route path='/' element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="events" element={<EventList/>} />
          <Route path='/event/:id' element={<EventDetails/> }/>
          <Route path='/schedule' element={<EventSchedule/> }/>
          <Route path='/exhibitors' element={<ExhibitorList/> }/>
          <Route path="/exhibitor/:id" element={<ExhibitorProfile/>} />
          <Route path="Chat" element={<AttendeeChat/>} />
        </Route>

        {/* Admin Dashboard */}
        <Route element={<RequireAuth allowedRoles={["organizer", "admin"]} />}>
          <Route
            path="dashboard"
            element={user ? <AdminDashboardLayout logoutUser={logoutUser} /> : <Navigate to="/login" />}
          >
            <Route index element={<Main />} />
            <Route path="sidebar" element={<AdminSidebar />} />
            <Route path="topbar" element={<AdminTopbar />} />
            <Route path="addExpoDetails" element={<AddExpoDetails />} />
            <Route path="viewExpoDetails" element={<ViewExpoDetails />} />
            <Route path='editExpoDetails/:id' element={<EditExpoDetails />}></Route>
            <Route path='addbooth' element={<AssignBooth />}></Route>
            <Route path='viewbooth' element={<ViewAssignBooth />}></Route>
            <Route path='eventSchedule' element={<AddEventSchedule />}></Route>
            <Route path='viewSchedule' element={<ViewEventSchedule />}></Route>
            <Route path='application' element={<ExhibitorApplication />}></Route>
            <Route path='Chat' element={<AdminChat/>}></Route>
            <Route path='registerExhibitors' element={<RegisterExhibitor />}></Route>
            <Route path='profile' element={<MeProfile />}></Route>
          </Route>
        </Route>

        {/* Exhibitor Dashboard */}
        <Route element={<RequireAuth allowedRoles={["exhibitor"]} />}>
          <Route
            path="exhibitorsDashboard" 
            element={user ? <ExhibitorDashboardLayout logoutUser={logoutUser} /> : <Navigate to="/login" />}
          >
            <Route index element={<ExhibitorHome />} />
            <Route path="sidebar" element={<ExhibitorSidebar />} />
            <Route path="topbar" element={<ExhibitorTopbar />} />
            <Route path='addApplication' element={<AddExhibitorApplication />}></Route>
            <Route path='myApplication' element={<MyApplication />}></Route>
            <Route path='boothManagement' element={<ExhibitorBooth/>}></Route>
            <Route path='profile' element={<Profile />}></Route>
            <Route path='Chat' element={<ExhibitorChat />}></Route>
            <Route path='allEvents' element={<AllEvent />}></Route>
          </Route>
        </Route>

        {/* Auth routes */}
        <Route path="/register" element={<Registeration />} />
        <Route path="/login" element={<Login loginUser={loginUser} />} />
      </Routes>
    </BrowserRouter >
  );
}

export default App;

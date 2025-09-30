// src/components/RequireAuth.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const RequireAuth = ({ allowedRoles }) => {
  const userString = localStorage.getItem("user");
  let user = null;
  if (userString) {
    try {
      user = JSON.parse(userString);
    } catch(e) {
      user = null;
    }
  }
  const role = user?.role;
  const isLoggedIn = !!user;

  if (!isLoggedIn) {
    // not logged in
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // logged in but role not permitted
    return <Navigate to="/" replace />; // Or an Unauthorized page
  }

  return <Outlet />;
};

export default RequireAuth;

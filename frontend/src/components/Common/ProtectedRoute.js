import React from 'react';
import { Navigate } from 'react-router-dom';
// import { getCurrentUser } from '../../utils/localStorage'; // Removed as we are using JWT token now

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token'); // Revert to checking JWT token
  if (!token) {
    return <Navigate to="/" />;
  }
  return children;
};

export default ProtectedRoute;


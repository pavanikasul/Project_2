import React from 'react';
import { Navigate } from 'react-router-dom';

// Simple wrapper that redirects unauthenticated users to /login
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

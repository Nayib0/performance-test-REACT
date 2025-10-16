import React from 'react';
import { Navigate } from 'react-router-dom';
import { Auth } from '../hooks/Auth';


export const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = Auth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

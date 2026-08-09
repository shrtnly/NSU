import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useParking } from '../../context/ParkingContext';

export const ProtectedRoute = ({ children }) => {
  const { currentUser } = useParking();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return children;
};

import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  // Rediriger vers la page d'authentification si l'utilisateur n'est pas connecté
  if (!user) {
    return <Navigate to="/auth" replace/>;
  }
  
  // Si des rôles sont spécifiés et que l'utilisateur n'a pas le rôle requis
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

export default ProtectedRoute; 
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "@app/store/authStore";

const ProtectedRoute = ({
  children,
  allowedRoles = ["admin", "demo-admin"],
}) => {
  const { user, isHydrated, accessToken } = useAuthStore();

  if (!isHydrated) return null;

  if (!user || !accessToken) {
    return <Navigate to="/auth/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export const ProtectedRoute = ({ children, role }) => {
  const { userData, authChecked } = useSelector((state) => state.user);

  // Wait until auth bootstrap finishes
  if (!authChecked) return null;

  // Not logged in → go to signin
  if (!userData) {
    return <Navigate to="/signin" replace />;
  }

  // Role-based guard
  if (role) {
    const allowedRoles = Array.isArray(role) ? role : [role];
    if (!allowedRoles.includes(userData.role)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

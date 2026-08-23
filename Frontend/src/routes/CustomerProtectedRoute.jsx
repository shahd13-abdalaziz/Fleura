import { Navigate } from "react-router-dom";
import { useCustomerAuth } from "../context/CustomerAuthContext.jsx";

export default function CustomerProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useCustomerAuth();

  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}

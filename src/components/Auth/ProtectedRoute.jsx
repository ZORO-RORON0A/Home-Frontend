import { Navigate } from "react-router-dom";
import { tokenStore } from "../../api/tokenStore";

export default function ProtectedRoute({ children }) {
  return tokenStore.get() ? children : <Navigate to="/login" replace />;
}
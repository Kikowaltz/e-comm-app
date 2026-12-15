// components/AdminRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminRoute({ children }) {
    const { user, isAdmin } = useAuth();
    if (!user || !isAdmin) return <Navigate to="/" replace />;
    return children;
}
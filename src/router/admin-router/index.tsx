import { Navigate, Outlet, useLocation } from "react-router-dom";

const AdminRoute = () => {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toUpperCase();
  const userType = localStorage.getItem("user_type");

  const isAdmin = token && userType === "admin" && (role === "ADMIN" || role === "SUPER_ADMIN");

  if (!isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
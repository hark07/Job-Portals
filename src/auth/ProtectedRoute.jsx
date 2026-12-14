import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />

          <p className="mt-4 text-sm text-slate-500">Loading account...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const roleHome = {
      JOB_SEEKER: "/seeker/dashboard",
      EMPLOYER: "/employer/dashboard",
      ADMIN: "/admin/dashboard",
    };

    return <Navigate to={roleHome[user.role] || "/"} replace />;
  }

  return children || <Outlet />;
}

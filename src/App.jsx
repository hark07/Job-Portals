import { Navigate, Route, Routes } from "react-router-dom";

// Authentication
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import SeekerLayout from "./layouts/SeekerLayout";
import EmployerLayout from "./layouts/EmployerLayout";
import AdminLayout from "./layouts/AdminLayout";

// Public Pages
import Home from "./pages/public/Home";
import Jobs from "./pages/public/Jobs";
import JobDetails from "./pages/public/JobDetails";
import Companies from "./pages/public/Companies";
import About from "./pages/public/About";
import NotFound from "./pages/public/NotFound";

// Authentication Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Job Seeker Pages
import SeekerDashboard from "./pages/seeker/SeekerDashboard";
import Applications from "./pages/seeker/Applications";
import SavedJobs from "./pages/seeker/SavedJobs";

// Employer Pages
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import CompanyProfile from "./pages/employer/CompanyProfile";
import PostJob from "./pages/employer/PostJob";
import ManageJobs from "./pages/employer/ManageJobs";
import EditJob from "./pages/employer/EditJob";
import Applicants from "./pages/employer/Applicants";
import EmployerSettings from "./pages/employer/EmployerSettings";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageEmployers from "./pages/admin/ManageEmployers";
import ManageAdminJobs from "./pages/admin/ManageJobs";
import ManageCategories from "./pages/admin/ManageCategories";
import AdminReports from "./pages/admin/AdminReports";

function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC WEBSITE */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* AUTHENTICATION */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* JOB SEEKER */}
      <Route
        path="/seeker"
        element={
          <ProtectedRoute allowedRoles={["JOB_SEEKER"]}>
            <SeekerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<SeekerDashboard />} />
        <Route path="applications" element={<Applications />} />
        <Route path="saved-jobs" element={<SavedJobs />} />
      </Route>

      {/* EMPLOYER */}
      <Route
        path="/employer"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYER"]}>
            <EmployerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<EmployerDashboard />} />
        <Route path="company" element={<CompanyProfile />} />
        <Route path="jobs" element={<ManageJobs />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="jobs/:id/edit" element={<EditJob />} />
        <Route path="applicants" element={<Applicants />} />
        <Route path="settings" element={<EmployerSettings />} />
      </Route>

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="employers" element={<ManageEmployers />} />
        <Route path="jobs" element={<ManageAdminJobs />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

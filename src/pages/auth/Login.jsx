import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import { useAuth } from "../../auth/AuthContext";

const demoAccounts = [
  {
    role: "Admin",
    email: "admin@nepaljobs.com",
    password: "Admin@123",
  },
  {
    role: "Job Seeker",
    email: "jobseeker@nepaljobs.com",
    password: "User@123",
  },
  {
    role: "Employer",
    email: "employer@nepaljobs.com",
    password: "Employer@123",
  },
];

const roleRoutes = {
  ADMIN: "/admin/dashboard",
  JOB_SEEKER: "/seeker/dashboard",
  EMPLOYER: "/employer/dashboard",
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const user = login(email.trim(), password);

      const requestedPath =
        location.state?.from?.pathname || searchParams.get("redirect");

      const dashboard = roleRoutes[user.role] || "/";

      const destination =
        requestedPath &&
        requestedPath.startsWith("/") &&
        !requestedPath.startsWith("//") &&
        requestedPath !== "/login"
          ? requestedPath
          : dashboard;

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const useDemoAccount = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue your career journey."
    >
      <form onSubmit={handleLogin} className="space-y-5">
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3"
          >
            {error}
          </div>
        )}

        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-bold text-slate-700 mb-2"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-sm"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label
              htmlFor="login-password"
              className="text-sm font-bold text-slate-700"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-xs text-blue-700 font-semibold hover:text-blue-800"
            >
              Forgot Password?
            </Link>
          </div>

          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full border border-slate-200 rounded-xl pl-11 pr-12 py-3.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-sm"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white rounded-xl py-4 font-bold text-sm flex justify-center items-center gap-2 transition"
        >
          <LogIn size={18} />
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="relative my-7">
        <div className="border-t border-slate-200" />
        <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white px-3 text-xs text-slate-400">
          DEMO ACCOUNTS
        </span>
      </div>

      <div className="space-y-2">
        {demoAccounts.map((account) => (
          <button
            key={account.role}
            type="button"
            onClick={() => useDemoAccount(account)}
            className="w-full flex justify-between items-center border border-slate-200 rounded-lg p-3 hover:bg-blue-50 hover:border-blue-200 text-sm transition"
          >
            <span className="font-semibold text-slate-700">{account.role}</span>

            <span className="text-blue-700 text-xs font-bold">
              Use Demo Account
            </span>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-slate-500 mt-7">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-700 font-bold">
          Create Account
        </Link>
      </p>
    </AuthLayout>
  );
}

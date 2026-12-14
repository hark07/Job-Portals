import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  UserRound,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  BriefcaseBusiness,
} from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import { useAuth } from "../../auth/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const initialRole =
    params.get("role") === "EMPLOYER" ? "EMPLOYER" : "JOB_SEEKER";

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    if (role === "EMPLOYER" && !company.trim()) {
      setError("Please enter your company name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    setLoading(true);

    try {
      register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        ...(role === "EMPLOYER" && {
          company: company.trim(),
        }),
      });

      navigate(
        role === "EMPLOYER" ? "/employer/dashboard" : "/seeker/dashboard",
        { replace: true },
      );
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join NepalJobs and discover new opportunities."
    >
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => setRole("JOB_SEEKER")}
          className={`border rounded-xl p-4 text-center transition ${
            role === "JOB_SEEKER"
              ? "border-blue-600 bg-blue-50 text-blue-700"
              : "border-slate-200 text-slate-500 hover:border-slate-300"
          }`}
        >
          <UserRound size={25} className="mx-auto mb-2" />
          <span className="text-sm font-bold">Job Seeker</span>
        </button>

        <button
          type="button"
          onClick={() => setRole("EMPLOYER")}
          className={`border rounded-xl p-4 text-center transition ${
            role === "EMPLOYER"
              ? "border-blue-600 bg-blue-50 text-blue-700"
              : "border-slate-200 text-slate-500 hover:border-slate-300"
          }`}
        >
          <Building2 size={25} className="mx-auto mb-2" />
          <span className="text-sm font-bold">Employer</span>
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm"
          >
            {error}
          </div>
        )}

        <div>
          <label
            className="block text-sm font-bold mb-2"
            htmlFor="register-name"
          >
            {role === "EMPLOYER" ? "Contact Person Name" : "Full Name"}
          </label>

          <div className="relative">
            <User
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              id="register-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
              required
              className="w-full border rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-blue-600"
            />
          </div>
        </div>

        {role === "EMPLOYER" && (
          <div>
            <label
              className="block text-sm font-bold mb-2"
              htmlFor="register-company"
            >
              Company Name
            </label>

            <div className="relative">
              <BriefcaseBusiness
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                id="register-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enter company name"
                autoComplete="organization"
                required
                className="w-full border rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}

        <div>
          <label
            className="block text-sm font-bold mb-2"
            htmlFor="register-email"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              id="register-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              autoComplete="email"
              required
              className="w-full border rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-bold mb-2"
            htmlFor="register-password"
          >
            Password
          </label>

          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              required
              minLength={8}
              className="w-full border rounded-xl pl-11 pr-12 py-3.5 text-sm outline-none focus:border-blue-600"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-bold mb-2"
            htmlFor="confirm-password"
          >
            Confirm Password
          </label>

          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
            className="w-full border rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-600"
          />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-1 accent-blue-700"
          />
          <span className="text-xs text-slate-500 leading-5">
            I agree to the Terms and Conditions and Privacy Policy.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white rounded-xl py-4 font-bold text-sm transition"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-7">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-blue-700">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import { getUsers } from "../../auth/authStorage";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    const exists = getUsers().some(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (!exists) {
      setError("No account found with this email.");
      return;
    }

    setMessage(
      "Demo account found. Email recovery requires a backend service.",
    );
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your registered email address."
    >
      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm mb-5"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg text-sm mb-5"
        >
          <CheckCircle2 size={20} className="mb-2" />
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="forgot-email"
            className="block font-bold text-sm mb-2"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter registered email"
              autoComplete="email"
              className="w-full border rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white rounded-xl py-4 font-bold text-sm hover:bg-blue-800 transition"
        >
          Check Account
        </button>
      </form>

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-blue-700 text-sm font-bold mt-7"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>
    </AuthLayout>
  );
}

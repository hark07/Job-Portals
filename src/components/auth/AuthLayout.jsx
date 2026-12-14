import { Link } from "react-router-dom";
import { BriefcaseBusiness, ShieldCheck, ArrowLeft } from "lucide-react";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-50">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-orange-100/40 blur-3xl" />

      {/* Header */}
      <header className="relative z-10 border-b border-slate-100 bg-white">
        <div className="container-width flex h-20 items-center justify-between">
          <Link
            to="/"
            aria-label="NepalJobs homepage"
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-blue-700 p-2.5 text-white shadow-sm">
              <BriefcaseBusiness size={25} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Nepal<span className="text-blue-700">Jobs</span>
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:py-12">
        <div className="w-full max-w-md">
          {/* Heading */}
          <div className="mb-8 text-center">
            <div className="inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700">
              <ShieldCheck size={30} />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
              {title}
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-500">{subtitle}</p>
          </div>

          {/* Form Container */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {children}
          </div>

          {/* Footer */}
          <p className="mt-7 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} NepalJobs. Made with care in Nepal.
          </p>
        </div>
      </main>
    </div>
  );
}

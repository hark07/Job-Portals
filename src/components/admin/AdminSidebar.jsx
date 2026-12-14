import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  Tags,
  BarChart3,
  ShieldCheck,
  X,
  ArrowRight,
} from "lucide-react";

const items = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Manage Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    name: "Employers",
    path: "/admin/employers",
    icon: Building2,
  },
  {
    name: "Manage Jobs",
    path: "/admin/jobs",
    icon: BriefcaseBusiness,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    name: "Reports",
    path: "/admin/reports",
    icon: BarChart3,
  },
];

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile Backdrop */}
      {open && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b px-6">
          <Link
            to="/admin/dashboard"
            onClick={onClose}
            className="text-2xl font-bold text-primary-600"
          >
            NepalJobs<span className="text-orange-500">.</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-5 py-6">
          {/* Admin Profile */}
          <div className="mb-7 flex items-center gap-3 rounded-xl bg-primary-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-gray-900">Administrator</p>
              <p className="text-xs text-gray-500">Platform Control</p>
            </div>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Administration
          </p>

          <nav className="space-y-1" aria-label="Admin navigation">
            {items.map(({ name, path, icon: Icon, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-primary-50 text-primary-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-primary-600"
                  }`
                }
              >
                <Icon size={19} />
                {name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Information */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-gray-50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-800">
                NepalJobs Admin
              </p>
              <ShieldCheck size={17} className="text-primary-600" />
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              Review listings and help keep the platform trustworthy.
            </p>

            <Link
              to="/"
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              Visit Website
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

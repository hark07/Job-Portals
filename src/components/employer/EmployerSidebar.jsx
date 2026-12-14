import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  BriefcaseBusiness,
  PlusCircle,
  Users,
  Settings,
  X,
  ArrowRight,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/employer/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Company Profile",
    path: "/employer/company",
    icon: Building2,
  },
  {
    name: "Manage Jobs",
    path: "/employer/jobs",
    icon: BriefcaseBusiness,
  },
  {
    name: "Post a Job",
    path: "/employer/post-job",
    icon: PlusCircle,
  },
  {
    name: "Applicants",
    path: "/employer/applicants",
    icon: Users,
  },
  {
    name: "Settings",
    path: "/employer/settings",
    icon: Settings,
  },
];

export default function EmployerSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        aria-label="Employer navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b px-6">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-2 text-2xl font-bold text-primary-600"
          >
            <BriefcaseBusiness size={25} />

            <span>
              NepalJobs<span className="text-orange-500">.</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-5 py-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Employer Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map(({ name, path, icon: Icon, end }) => (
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

        {/* Free Job Posting Card */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-green-50 p-4">
            <BriefcaseBusiness size={24} className="mb-3 text-green-600" />

            <h3 className="font-semibold text-gray-900">Free Job Posting</h3>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              Post opportunities and connect with job seekers without a posting
              fee.
            </p>

            <Link
              to="/employer/post-job"
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:underline"
            >
              Post a Job
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

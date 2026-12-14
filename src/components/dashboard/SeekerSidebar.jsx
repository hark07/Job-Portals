import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Bookmark,
  FileText,
  Bell,
  Settings,
  BriefcaseBusiness,
  X,
  ArrowRight,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/seeker/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "My Profile",
    path: "/seeker/profile",
    icon: UserRound,
  },
  {
    name: "Saved Jobs",
    path: "/seeker/saved-jobs",
    icon: Bookmark,
  },
  {
    name: "My Applications",
    path: "/seeker/applications",
    icon: FileText,
  },
  {
    name: "Notifications",
    path: "/seeker/notifications",
    icon: Bell,
  },
  {
    name: "Settings",
    path: "/seeker/settings",
    icon: Settings,
  },
];

export default function SeekerSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Job seeker navigation"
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
            Job Seeker Menu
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

        {/* Browse Jobs Card */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-primary-50 p-4">
            <BriefcaseBusiness className="mb-3 text-primary-600" size={24} />

            <h3 className="font-semibold text-gray-900">Looking for work?</h3>

            <p className="mb-3 mt-1 text-xs leading-5 text-gray-500">
              Discover opportunities from companies across Nepal.
            </p>

            <Link
              to="/jobs"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:underline"
            >
              Browse Jobs
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

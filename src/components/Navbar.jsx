import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

import { useAuth } from "../auth/AuthContext";

const links = [
  { name: "Home", path: "/" },
  { name: "Find Jobs", path: "/jobs" },
  { name: "Companies", path: "/companies" },
  { name: "About Us", path: "/about" },
];

const roleRoutes = {
  ADMIN: "/admin/dashboard",
  JOB_SEEKER: "/seeker/dashboard",
  EMPLOYER: "/employer/dashboard",
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboard = user ? roleRoutes[user.role] : null;

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container-width h-20 flex items-center justify-between">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <div className="bg-blue-700 text-white p-2.5 rounded-xl">
            <BriefcaseBusiness size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-navy font-display">
              Nepal<span className="text-blue-700">Jobs</span>
            </h1>
            <p className="text-[10px] text-slate-400 tracking-widest">
              YOUR CAREER PARTNER
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-blue-700"
                    : "text-slate-600 hover:text-blue-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-slate-600">
                Hello, <strong>{user.name || user.fullName || "User"}</strong>
              </span>

              <Link
                to={dashboard || "/"}
                className="flex items-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-3 rounded-lg text-sm font-bold"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 px-4 py-3 rounded-lg text-sm font-bold"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-bold text-slate-700 hover:text-blue-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg text-sm font-bold shadow-sm"
              >
                Register
              </Link>

              <Link
                to="/register?role=EMPLOYER"
                className="border border-blue-200 text-blue-700 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-bold"
              >
                Post a Job
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t bg-white p-5 space-y-4">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block font-semibold py-2 ${
                  isActive ? "text-blue-700" : "text-slate-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="pt-3 border-t space-y-3">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <UserRound size={17} />
                  <span>{user.name || user.fullName || "User"}</span>
                </div>

                <Link
                  to={dashboard || "/"}
                  onClick={closeMenu}
                  className="block text-center bg-blue-50 text-blue-700 rounded-lg py-3 font-semibold"
                >
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full border border-slate-200 text-red-600 rounded-lg py-3 font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex-1 text-center border rounded-lg py-3 font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex-1 text-center bg-blue-700 text-white rounded-lg py-3 font-semibold"
                >
                  Register
                </Link>
              </div>
            )}

            {!user && (
              <Link
                to="/register?role=EMPLOYER"
                onClick={closeMenu}
                className="block text-center border border-blue-200 text-blue-700 rounded-lg py-3 font-semibold"
              >
                Post a Job
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

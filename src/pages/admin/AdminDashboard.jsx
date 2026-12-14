import { Link } from "react-router-dom";
import {
  Users,
  Building2,
  BriefcaseBusiness,
  FileText,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  getAdminStatistics,
  getAdminJobs,
  getAdminUsers,
} from "../../utils/adminStorage";

export default function AdminDashboard() {
  const stats = getAdminStatistics();
  const jobs = getAdminJobs();
  const users = getAdminUsers();

  const cards = [
    {
      label: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      link: "/admin/users",
    },
    {
      label: "Employers",
      value: stats.employers,
      icon: Building2,
      color: "bg-purple-50 text-purple-600",
      link: "/admin/employers",
    },
    {
      label: "Total Jobs",
      value: stats.totalJobs,
      icon: BriefcaseBusiness,
      color: "bg-orange-50 text-orange-600",
      link: "/admin/jobs",
    },
    {
      label: "Applications",
      value: stats.totalApplications,
      icon: FileText,
      color: "bg-green-50 text-green-600",
      link: "/admin/reports",
    },
  ];

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor and manage the NepalJobs platform.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.label}
              to={card.link}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={22} />
                </div>
                <ArrowUpRight size={18} className="text-gray-400" />
              </div>
              <p className="mt-5 text-sm text-gray-500">{card.label}</p>
              <h2 className="mt-1 text-3xl font-bold text-gray-900">
                {card.value}
              </h2>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Job Listings
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Latest employer-created jobs.
              </p>
            </div>
            <Link
              to="/admin/jobs"
              className="text-sm font-semibold text-primary-600 hover:underline"
            >
              View all
            </Link>
          </div>

          {recentJobs.length ? (
            <div className="mt-5 divide-y divide-gray-100">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{job.title}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-gray-500">
              No employer job listings yet.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">Platform Overview</h2>

          <div className="mt-5 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-600" size={20} />
                <span className="text-sm text-gray-600">Active Jobs</span>
              </div>
              <strong className="text-gray-900">{stats.activeJobs}</strong>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="text-orange-500" size={20} />
                <span className="text-sm text-gray-600">Pending Jobs</span>
              </div>
              <strong className="text-gray-900">{stats.pendingJobs}</strong>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="text-red-500" size={20} />
                <span className="text-sm text-gray-600">Suspended Users</span>
              </div>
              <strong className="text-gray-900">{stats.suspendedUsers}</strong>
            </div>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs text-gray-400">
              Registered accounts: {users.length}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

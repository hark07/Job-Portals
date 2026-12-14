import { Users, BriefcaseBusiness, FileText, TrendingUp } from "lucide-react";

import {
  getAdminStatistics,
  getAdminUsers,
  getAdminJobs,
  getAdminApplications,
} from "../../utils/adminStorage";

export default function AdminReports() {
  const stats = getAdminStatistics();
  const users = getAdminUsers();
  const jobs = getAdminJobs();
  const applications = getAdminApplications();

  const applicationStatuses = applications.reduce((counts, application) => {
    const status = application.status || "PENDING";
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, {});

  const userRoles = [
    {
      name: "Job Seekers",
      count: users.filter((user) => user.role === "JOB_SEEKER").length,
    },
    {
      name: "Employers",
      count: users.filter((user) => user.role === "EMPLOYER").length,
    },
    {
      name: "Administrators",
      count: users.filter((user) => user.role === "ADMIN").length,
    },
  ];

  const maxUsers = Math.max(1, ...userRoles.map((item) => item.count));

  const statusColors = {
    PENDING: "bg-yellow-500",
    REVIEWED: "bg-blue-500",
    SHORTLISTED: "bg-green-500",
    REJECTED: "bg-red-500",
  };

  const employerJobStats = [
    {
      label: "Employer Listings",
      count: jobs.length,
    },
    {
      label: "Active Listings",
      count: jobs.filter((job) => job.status === "ACTIVE").length,
    },
    {
      label: "Paused Listings",
      count: jobs.filter((job) => job.status === "PAUSED").length,
    },
    {
      label: "Pending Listings",
      count: jobs.filter((job) => job.status === "PENDING").length,
    },
  ];

  const summaryCards = [
    {
      label: "Registered Users",
      value: stats.totalUsers,
      icon: Users,
    },
    {
      label: "All Published Jobs",
      value: stats.activeJobs,
      icon: BriefcaseBusiness,
    },
    {
      label: "Applications",
      value: stats.totalApplications,
      icon: FileText,
    },
    {
      label: "Pending Jobs",
      value: stats.pendingJobs,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Platform Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review NepalJobs registration and activity statistics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <Icon size={21} />
              </div>

              <p className="mt-4 text-sm text-gray-500">{item.label}</p>

              <p className="mt-1 text-3xl font-bold text-gray-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Distribution */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">User Distribution</h2>

          <p className="mt-1 text-sm text-gray-500">
            Accounts grouped by role.
          </p>

          <div className="mt-6 space-y-5">
            {userRoles.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{item.name}</span>

                  <span className="font-semibold text-gray-900">
                    {item.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-primary-600"
                    style={{
                      width: `${(item.count / maxUsers) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Application Status */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Application Status
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Current status of submitted applications.
          </p>

          {Object.keys(applicationStatuses).length > 0 ? (
            <div className="mt-6 space-y-4">
              {Object.entries(applicationStatuses).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        statusColors[status] || "bg-gray-400"
                      }`}
                    />

                    <span className="text-sm text-gray-700">
                      {status.replaceAll("_", " ")}
                    </span>
                  </div>

                  <strong className="text-sm text-gray-900">{count}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-sm text-gray-500">
              No applications have been submitted yet.
            </p>
          )}
        </section>
      </div>

      {/* Employer Job Summary */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">
          Employer Job Listing Summary
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Statistics for employer-created listings only.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {employerJobStats.map((item) => (
            <div key={item.label} className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">{item.label}</p>

              <p className="mt-1 text-2xl font-bold text-gray-900">
                {item.count}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

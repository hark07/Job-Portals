import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  CheckCircle2,
  PlusCircle,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { getEmployerJobs, getJobApplicants } from "../../utils/employerStorage";

export default function EmployerDashboard() {
  const { user } = useAuth();

  const employerJobs = getEmployerJobs(user.id);
  const applicants = getJobApplicants(user.id);

  const activeJobs = employerJobs.filter((job) => job.status === "ACTIVE");

  const stats = [
    {
      title: "Total Jobs",
      value: employerJobs.length,
      icon: BriefcaseBusiness,
      color: "bg-blue-50 text-blue-600",
      link: "/employer/jobs",
    },
    {
      title: "Active Jobs",
      value: activeJobs.length,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
      link: "/employer/jobs",
    },
    {
      title: "Total Applicants",
      value: applicants.length,
      icon: Users,
      color: "bg-orange-50 text-orange-600",
      link: "/employer/applicants",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Employer Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your job listings and find great candidates.
          </p>
        </div>

        <Link
          to="/employer/post-job"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <PlusCircle size={18} />
          Post a Job
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.title}
              to={stat.link}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <ArrowUpRight size={18} className="text-gray-400" />
              </div>

              <p className="mt-5 text-sm text-gray-500">{stat.title}</p>
              <h2 className="mt-1 text-3xl font-bold text-gray-900">
                {stat.value}
              </h2>
            </Link>
          );
        })}
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Job Listings
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Your latest job opportunities.
            </p>
          </div>

          <Link
            to="/employer/jobs"
            className="text-sm font-semibold text-primary-600 hover:underline"
          >
            Manage all
          </Link>
        </div>

        {employerJobs.length > 0 ? (
          <div className="mt-5 divide-y divide-gray-100">
            {employerJobs.slice(0, 5).map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    to={`/employer/jobs/${job.id}/edit`}
                    className="font-semibold text-gray-900 hover:text-primary-600"
                  >
                    {job.title}
                  </Link>

                  <p className="mt-1 text-sm text-gray-500">
                    {job.location} · {job.type}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500">
                    {getJobApplicants(user.id, job.id).length} applicants
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      job.status === "ACTIVE"
                        ? "bg-green-50 text-green-700"
                        : job.status === "PENDING"
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <BriefcaseBusiness size={38} className="mx-auto text-gray-300" />

            <h3 className="mt-3 font-semibold text-gray-800">
              No jobs posted yet
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Create your first job listing to start receiving applications.
            </p>

            <Link
              to="/employer/post-job"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
            >
              <PlusCircle size={17} />
              Post Your First Job
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-2xl bg-gradient-to-r from-primary-700 to-primary-500 p-6 text-white sm:p-8">
        <h2 className="text-xl font-bold">Find your next great employee</h2>

        <p className="mt-2 max-w-xl text-sm text-white/80">
          Publish a clear job description and connect with people looking for
          opportunities across Nepal.
        </p>

        <Link
          to="/employer/post-job"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 hover:bg-gray-100"
        >
          Create a Job Listing
          <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}

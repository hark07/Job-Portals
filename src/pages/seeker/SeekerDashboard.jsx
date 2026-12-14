import { Link } from "react-router-dom";
import {
  Bookmark,
  FileText,
  UserRound,
  ArrowUpRight,
  Search,
} from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import {
  getApplications,
  getSavedJobs,
  getSeekerProfile,
} from "../../utils/seekerStorage";
import { getAllJobs } from "../../utils/allJobs";

export default function SeekerDashboard() {
  const { user } = useAuth();

  const jobs = getAllJobs();
  const applications = getApplications(user.id);
  const savedJobs = getSavedJobs(user.id);
  const profile = getSeekerProfile(user);

  const profileFields = [
    profile.fullName,
    profile.email,
    profile.phone,
    profile.location,
    profile.headline,
    profile.bio,
    profile.skills?.length,
    profile.education,
  ];

  const completion = Math.round(
    (profileFields.filter(Boolean).length / profileFields.length) * 100,
  );

  const stats = [
    {
      title: "Applications",
      value: applications.length,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
      link: "/seeker/applications",
    },
    {
      title: "Saved Jobs",
      value: savedJobs.length,
      icon: Bookmark,
      color: "bg-orange-50 text-orange-600",
      link: "/seeker/saved-jobs",
    },
    {
      title: "Profile Completion",
      value: `${completion}%`,
      icon: UserRound,
      color: "bg-green-50 text-green-600",
      link: "/seeker/profile",
    },
  ];

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.appliedAt || 0) - new Date(a.appliedAt || 0))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track your job search and discover new opportunities.
          </p>
        </div>

        <Link
          to="/jobs"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <Search size={17} />
          Find Jobs
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              to={stat.link}
              key={stat.title}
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

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Applications
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your latest job applications.
              </p>
            </div>

            <Link
              to="/seeker/applications"
              className="text-sm font-semibold text-primary-600 hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="mt-5 divide-y divide-gray-100">
            {recentApplications.length ? (
              recentApplications.map((application) => {
                const job = jobs.find(
                  (item) => String(item.id) === String(application.jobId),
                );

                if (!job) return null;

                return (
                  <div
                    key={application.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <Link
                        to={`/jobs/${job.id}`}
                        className="font-semibold text-gray-900 hover:text-primary-600"
                      >
                        {job.title}
                      </Link>

                      <p className="mt-1 text-sm text-gray-500">
                        {job.company}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Applied{" "}
                        {new Date(application.appliedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <span className="w-fit rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-700">
                      {application.status || "PENDING"}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="py-10 text-center">
                <FileText className="mx-auto text-gray-300" size={34} />

                <p className="mt-3 font-medium text-gray-700">
                  No applications yet
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Find a job and submit your first application.
                </p>

                <Link
                  to="/jobs"
                  className="mt-4 inline-block text-sm font-semibold text-primary-600 hover:underline"
                >
                  Browse available jobs
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">Profile Strength</h2>

          <p className="mt-1 text-sm text-gray-500">
            A complete profile helps employers understand your experience.
          </p>

          <div className="my-6 flex items-center justify-center">
            <div
              className="flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#16a34a ${completion}%, #e5e7eb 0)`,
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-bold text-gray-900">
                  {completion}%
                </span>
                <span className="text-xs text-gray-500">Complete</span>
              </div>
            </div>
          </div>

          <Link
            to="/seeker/profile"
            className="block rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-primary-700"
          >
            Complete Your Profile
          </Link>
        </section>
      </div>

      <section className="rounded-2xl bg-gradient-to-r from-primary-700 to-primary-500 p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Your next opportunity awaits</h2>

            <p className="mt-2 max-w-xl text-sm text-white/80">
              Explore opportunities from employers across Nepal and take the
              next step in your career.
            </p>
          </div>

          <Link
            to="/jobs"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 hover:bg-gray-100"
          >
            Explore Jobs
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}

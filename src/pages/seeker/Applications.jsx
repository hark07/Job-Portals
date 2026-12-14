import { useState } from "react";
import { FileText, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { getApplications } from "../../utils/seekerStorage";
import { getAllJobs } from "../../utils/allJobs";

const statusStyles = {
  PENDING: "bg-yellow-50 text-yellow-700",
  REVIEWED: "bg-blue-50 text-blue-700",
  SHORTLISTED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
};

export default function Applications() {
  const { user } = useAuth();
  const [filter, setFilter] = useState("ALL");

  const jobs = getAllJobs();

  const applications = getApplications(user.id)
    .map((application) => ({
      ...application,
      job: jobs.find((job) => String(job.id) === String(application.jobId)),
    }))
    .filter((application) => application.job);

  const filtered = applications.filter(
    (application) => filter === "ALL" || application.status === filter,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor the jobs you have applied for.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["ALL", "PENDING", "REVIEWED", "SHORTLISTED", "REJECTED"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === status
                  ? "bg-primary-600 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {status === "ALL" ? "All Applications" : status}
            </button>
          ),
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {filtered.length ? (
          <div className="divide-y divide-gray-100">
            {filtered.map((application) => (
              <div
                key={application.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    to={`/jobs/${application.job.id}`}
                    className="font-semibold text-gray-900 hover:text-primary-600"
                  >
                    {application.job.title}
                  </Link>

                  <p className="mt-1 text-sm text-gray-500">
                    {application.job.company}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Applied on{" "}
                    {new Date(application.appliedAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[application.status] ||
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {application.status || "PENDING"}
                  </span>

                  <Link
                    to={`/jobs/${application.job.id}`}
                    aria-label="View job"
                    className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50"
                  >
                    <ExternalLink size={17} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <FileText className="mx-auto text-gray-300" size={40} />

            <h2 className="mt-4 font-semibold text-gray-800">
              No applications found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {filter === "ALL"
                ? "Your submitted applications will appear here."
                : `You don't have any ${filter.toLowerCase()} applications.`}
            </p>

            <Link
              to="/jobs"
              className="mt-5 inline-block text-sm font-semibold text-primary-600 hover:underline"
            >
              Explore jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

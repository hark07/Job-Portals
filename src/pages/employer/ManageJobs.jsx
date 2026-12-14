import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  PlusCircle,
  Pencil,
  Trash2,
  BriefcaseBusiness,
  Users,
  Pause,
  Play,
} from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import {
  getEmployerJobs,
  deleteEmployerJob,
  updateEmployerJobStatus,
  getJobApplicants,
} from "../../utils/employerStorage";

export default function ManageJobs() {
  const { user } = useAuth();
  const location = useLocation();

  const [list, setList] = useState(() => getEmployerJobs(user.id));
  const [message, setMessage] = useState(location.state?.message || "");

  const refresh = () => {
    setList(getEmployerJobs(user.id));
  };

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleDelete = (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    const result = deleteEmployerJob(user.id, jobId);

    if (result !== false) {
      refresh();
      setMessage("Job deleted successfully.");
    } else {
      setMessage("Unable to delete this job.");
    }
  };

  const handleToggle = (job) => {
    const nextStatus = job.status === "ACTIVE" ? "PAUSED" : "ACTIVE";

    const result = updateEmployerJobStatus(user.id, job.id, nextStatus);

    if (result !== false) {
      refresh();
      setMessage(`Job ${nextStatus.toLowerCase()} successfully.`);
    } else {
      setMessage("Unable to update this job.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Jobs</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage all the jobs posted by your company.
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

      {message && (
        <div
          role="status"
          className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {list.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {list.map((job) => (
              <article
                key={job.id}
                className="flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center"
              >
                <div className="min-w-0">
                  <h2 className="font-bold text-gray-900">{job.title}</h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {job.category} · {job.location} · {job.type}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <Users size={14} />
                      {getJobApplicants(user.id, job.id).length} applicants
                    </span>

                    <span>
                      Posted{" "}
                      {job.createdAt
                        ? new Date(job.createdAt).toLocaleDateString()
                        : "Date unavailable"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      job.status === "ACTIVE"
                        ? "bg-green-50 text-green-700"
                        : job.status === "PENDING"
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {job.status}
                  </span>

                  <Link
                    to={`/employer/jobs/${job.id}/edit`}
                    aria-label={`Edit ${job.title}`}
                    className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
                  >
                    <Pencil size={17} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleToggle(job)}
                    aria-label={
                      job.status === "ACTIVE" ? "Pause job" : "Activate job"
                    }
                    className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
                  >
                    {job.status === "ACTIVE" ? (
                      <Pause size={17} />
                    ) : (
                      <Play size={17} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(job.id)}
                    aria-label={`Delete ${job.title}`}
                    className="rounded-lg border border-red-100 p-2.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <BriefcaseBusiness size={40} className="mx-auto text-gray-300" />

            <h2 className="mt-4 font-semibold text-gray-800">
              You haven't posted any jobs
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Create your first listing to start receiving applications.
            </p>

            <Link
              to="/employer/post-job"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
            >
              <PlusCircle size={17} />
              Post a Job
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

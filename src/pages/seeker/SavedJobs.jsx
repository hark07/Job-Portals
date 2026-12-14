import { useState } from "react";
import { Bookmark, Trash2, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { getSavedJobs, toggleSavedJob } from "../../utils/seekerStorage";
import { getAllJobs } from "../../utils/allJobs";

export default function SavedJobs() {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState(() =>
    getSavedJobs(user.id).map((item) =>
      String(typeof item === "object" ? (item.jobId ?? item.id) : item),
    ),
  );

  const jobs = getAllJobs();

  const savedJobs = jobs.filter((job) => savedIds.includes(String(job.id)));

  const removeJob = (jobId) => {
    const updated = toggleSavedJob(user.id, jobId);

    setSavedIds(
      updated.map((item) =>
        String(typeof item === "object" ? (item.jobId ?? item.id) : item),
      ),
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Saved Jobs</h1>
        <p className="mt-1 text-sm text-gray-500">
          Jobs you have bookmarked for later.
        </p>
      </div>

      {savedJobs.length ? (
        <div className="grid gap-4">
          {savedJobs.map((job) => (
            <article
              key={job.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <Link
                  to={`/jobs/${job.id}`}
                  className="font-bold text-gray-900 hover:text-primary-600"
                >
                  {job.title}
                </Link>

                <p className="mt-1 text-sm text-gray-500">{job.company}</p>

                <p className="mt-2 text-xs text-gray-400">
                  {job.location}
                  {job.type ? ` • ${job.type}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to={`/jobs/${job.id}`}
                  className="rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  View Job
                </Link>

                <button
                  onClick={() => removeJob(job.id)}
                  aria-label={`Remove ${job.title} from saved jobs`}
                  className="rounded-xl border border-gray-200 p-2.5 text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center">
          <Bookmark className="mx-auto text-gray-300" size={40} />

          <h2 className="mt-4 font-semibold text-gray-800">
            No saved jobs yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Save interesting jobs and come back to them later.
          </p>

          <Link
            to="/jobs"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <Search size={17} />
            Browse Jobs
          </Link>
        </div>
      )}
    </div>
  );
}

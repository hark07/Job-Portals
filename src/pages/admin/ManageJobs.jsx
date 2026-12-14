import { useState } from "react";
import {
  Search,
  BriefcaseBusiness,
  CheckCircle2,
  PauseCircle,
  Trash2,
} from "lucide-react";
import {
  getAdminJobs,
  updateAdminJobStatus,
  deleteAdminJob,
} from "../../utils/adminStorage";

export default function ManageJobs() {
  const [jobs, setJobs] = useState(() => getAdminJobs());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const refresh = () => setJobs(getAdminJobs());

  const filteredJobs = jobs.filter((job) => {
    const matchesFilter = filter === "ALL" || job.status === filter;
    const term = search.toLowerCase();

    const matchesSearch =
      (job.title || "").toLowerCase().includes(term) ||
      (job.company || "").toLowerCase().includes(term) ||
      (job.location || "").toLowerCase().includes(term);

    return matchesFilter && matchesSearch;
  });

  const changeStatus = (jobId, status) => {
    updateAdminJobStatus(jobId, status);
    refresh();
  };

  const removeJob = (jobId) => {
    if (!window.confirm("Permanently delete this job listing?")) return;

    deleteAdminJob(jobId);
    refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Job Moderation</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage employer-created job listings.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title, company, or location..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-primary-500"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500"
        >
          <option value="ALL">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="ACTIVE">Active</option>
          <option value="PAUSED">Paused</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {filteredJobs.length ? (
          <div className="divide-y divide-gray-100">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
                    <BriefcaseBusiness size={21} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-gray-900">{job.title}</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {job.company} · {job.location}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {job.category} · {job.type}
                      {job.createdAt
                        ? ` · ${new Date(job.createdAt).toLocaleDateString()}`
                        : ""}
                    </p>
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

                  {job.status !== "ACTIVE" && (
                    <button
                      onClick={() => changeStatus(job.id, "ACTIVE")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                    >
                      <CheckCircle2 size={15} /> Approve / Activate
                    </button>
                  )}

                  {job.status === "ACTIVE" && (
                    <button
                      onClick={() => changeStatus(job.id, "PAUSED")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      <PauseCircle size={15} /> Pause
                    </button>
                  )}

                  <button
                    onClick={() => removeJob(job.id)}
                    aria-label={`Delete ${job.title}`}
                    className="rounded-lg border border-red-200 p-2.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="p-12 text-center text-sm text-gray-500">
            No job listings match your search.
          </p>
        )}
      </div>
    </div>
  );
}

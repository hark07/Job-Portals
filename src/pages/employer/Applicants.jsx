import { useMemo, useState } from "react";
import { FileText, UserRound } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { getSeekerProfile } from "../../utils/seekerStorage";
import {
  getEmployerJobs,
  getJobApplicants,
  updateApplicantStatus,
} from "../../utils/employerStorage";

const statuses = ["PENDING", "REVIEWED", "SHORTLISTED", "REJECTED"];

const statusStyles = {
  PENDING: "bg-yellow-50 text-yellow-700",
  REVIEWED: "bg-blue-50 text-blue-700",
  SHORTLISTED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
};

export default function Applicants() {
  const { user } = useAuth();
  const [selectedJob, setSelectedJob] = useState("ALL");
  const [refreshKey, setRefreshKey] = useState(0);

  const employerJobs = useMemo(
    () => getEmployerJobs(user.id),
    [user.id, refreshKey],
  );

  const applicants = useMemo(
    () => getJobApplicants(user.id, selectedJob === "ALL" ? null : selectedJob),
    [user.id, selectedJob, refreshKey],
  );

  const changeStatus = (applicationId, status) => {
    const result = updateApplicantStatus(applicationId, status);

    if (result !== false) {
      setRefreshKey((current) => current + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Applicants</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review candidates who applied to your job listings.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5">
        <label className="block max-w-sm text-sm font-medium text-gray-700">
          Filter by Job
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500"
          >
            <option value="ALL">All job listings</option>
            {employerJobs.map((job) => (
              <option key={job.id} value={String(job.id)}>
                {job.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {applicants.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {applicants.map((application) => {
              const profile =
                getSeekerProfile({
                  id: application.userId,
                  name: "Job Seeker",
                  email: "",
                }) || {};

              const applicantName = profile.fullName || "Job Seeker";

              return (
                <article
                  key={application.id}
                  className="flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-50 text-primary-600">
                      {profile.photo ? (
                        <img
                          src={profile.photo}
                          alt={`${applicantName} profile`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <UserRound size={23} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-semibold text-gray-900">
                        {applicantName}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        {profile.headline ||
                          "No professional headline provided"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Applied for: {application.job?.title || "Unknown job"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Applied on:{" "}
                        {application.appliedAt
                          ? new Date(application.appliedAt).toLocaleDateString()
                          : "Date unavailable"}
                      </p>

                      {profile.skills?.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {profile.skills.map((skill, index) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[application.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {application.status || "PENDING"}
                    </span>

                    <select
                      aria-label={`Update status for ${applicantName}`}
                      value={application.status || "PENDING"}
                      onChange={(e) =>
                        changeStatus(application.id, e.target.value)
                      }
                      className="rounded-xl border border-gray-200 px-3 py-2.5 text-xs font-medium outline-none focus:border-primary-500"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <FileText size={40} className="mx-auto text-gray-300" />
            <h2 className="mt-4 font-semibold text-gray-800">
              No applicants yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Applications for your job listings will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

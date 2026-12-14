import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  Clock,
  Wallet,
  CalendarDays,
  Building2,
  Bookmark,
  ArrowLeft,
  CheckCircle2,
  Share2,
} from "lucide-react";

import { getJobById } from "../../utils/allJobs";
import { useAuth } from "../../auth/AuthContext";
import { applyForJob } from "../../utils/seekerStorage";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const [saved, setSaved] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");
  const [shareMessage, setShareMessage] = useState("");

  const job = getJobById(id);

  const handleApply = () => {
    setApplyMessage("");

    if (!user) {
      navigate("/login", {
        state: {
          from: {
            pathname: `/jobs/${id}`,
          },
        },
      });

      return;
    }

    if (user.role !== "JOB_SEEKER") {
      setApplyMessage("Only job seekers can apply for jobs.");
      return;
    }

    try {
      const result = applyForJob(user.id, job.id);

      setApplyMessage(
        result?.message || "Your application has been submitted.",
      );
    } catch (error) {
      setApplyMessage(
        error.message || "Unable to submit your application. Please try again.",
      );
    }
  };

  const handleShare = async () => {
    setShareMessage("");

    try {
      if (navigator.share) {
        await navigator.share({
          title: job.title,
          text: `Check out this job opportunity at ${job.company}.`,
          url: window.location.href,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setShareMessage("Job link copied to clipboard.");
      } else {
        setShareMessage("Sharing is not supported in this browser.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setShareMessage("Unable to share this job right now.");
      }
    }
  };

  if (!job) {
    return (
      <div className="container-width py-24 text-center">
        <Building2 size={45} className="mx-auto text-slate-300" />

        <h1 className="text-3xl font-bold mt-5">Job Not Found</h1>

        <p className="text-slate-500 mt-3">
          This job listing does not exist or is no longer available.
        </p>

        <Link
          to="/jobs"
          className="inline-block mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-bold"
        >
          Browse Jobs
        </Link>
      </div>
    );
  }

  const jobOverview = [
    [Briefcase, "Job Type", job.type || "Not specified"],
    [MapPin, "Location", job.location || "Not specified"],
    [Wallet, "Salary", job.salary || "Negotiable"],
    [Clock, "Experience", job.experience || "Not specified"],
    [Building2, "Vacancies", job.vacancies || "Not specified"],
    [CalendarDays, "Posted", job.posted || "Recently"],
  ];

  const requirements = Array.isArray(job.requirements) ? job.requirements : [];

  return (
    <div className="container-width py-10 animate-in">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700 mb-7"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      <div className="grid lg:grid-cols-3 gap-7">
        <div className="lg:col-span-2 space-y-6">
          {/* JOB HEADER */}
          <div className="bg-white border rounded-2xl p-6 sm:p-7">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                <Building2 size={30} />
              </div>

              <div className="flex-1 min-w-0">
                {job.featured && (
                  <span className="text-xs text-blue-700 bg-blue-50 px-3 py-1 rounded-full font-bold">
                    Featured Job
                  </span>
                )}

                <h1 className="font-display text-2xl md:text-3xl font-extrabold mt-3 break-words">
                  {job.title}
                </h1>

                <p className="text-slate-500 mt-2">{job.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 mt-8 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <MapPin size={17} />
                {job.location || "Location not specified"}
              </span>

              <span className="flex items-center gap-2">
                <Briefcase size={17} />
                {job.type || "Job type not specified"}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={17} />
                {job.experience || "Experience not specified"}
              </span>
            </div>

            <div className="border-t mt-7 pt-6 flex flex-wrap gap-4 items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Salary Range</p>

                <p className="text-xl font-extrabold text-blue-700 mt-1">
                  {job.salary || "Negotiable"}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSaved((current) => !current)}
                  aria-label={saved ? "Unsave job" : "Save job"}
                  aria-pressed={saved}
                  className={`border rounded-lg px-4 py-3 transition ${
                    saved
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share job"
                  className="border rounded-lg px-4 py-3 text-slate-600 hover:bg-slate-50"
                >
                  <Share2 size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleApply}
                  className="bg-blue-700 text-white rounded-lg px-6 py-3 font-bold hover:bg-blue-800 transition"
                >
                  Apply Now
                </button>
              </div>
            </div>

            {shareMessage && (
              <p className="text-xs text-slate-500 mt-3" role="status">
                {shareMessage}
              </p>
            )}

            {applyMessage && (
              <p className="text-sm text-blue-700 mt-3" role="status">
                {applyMessage}
              </p>
            )}
          </div>

          {/* JOB DESCRIPTION */}
          <div className="bg-white border rounded-2xl p-7">
            <h2 className="text-xl font-bold mb-5">Job Description</h2>

            <p className="text-slate-600 leading-8 whitespace-pre-line">
              {job.description || "No job description has been provided."}
            </p>

            <h3 className="font-bold text-lg mt-8 mb-4">Requirements</h3>

            {requirements.length > 0 ? (
              <div className="space-y-3">
                {requirements.map((item, index) => (
                  <p
                    key={`${index}-${item}`}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-green-600 shrink-0 mt-0.5"
                    />
                    {item}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No specific requirements have been listed.
              </p>
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-6">
          <div className="bg-white border rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-5">Job Overview</h3>

            {jobOverview.map(([Icon, label, value]) => (
              <div
                key={label}
                className="flex gap-3 py-3 border-b last:border-0"
              >
                <Icon size={18} className="text-blue-700 mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="font-semibold text-sm mt-1">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <h3 className="font-bold text-lg">About Company</h3>

            <div className="flex items-center gap-3 mt-5">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700">
                <Building2 size={24} />
              </div>

              <div className="min-w-0">
                <p className="font-bold text-sm break-words">{job.company}</p>
                <p className="text-xs text-slate-400">
                  {job.location || "Nepal"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/companies")}
              className="w-full mt-6 py-3 border border-blue-200 text-blue-700 rounded-lg font-bold text-sm hover:bg-blue-50 transition"
            >
              Explore Companies
            </button>
          </div>

          <div className="bg-blue-50 rounded-2xl p-6">
            <h3 className="font-bold">Interested in this job?</h3>

            <p className="text-sm text-slate-600 mt-2">
              Sign in as a job seeker to apply for this opportunity.
            </p>

            <button
              type="button"
              onClick={handleApply}
              className="w-full mt-5 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-bold text-sm transition"
            >
              Apply Now
            </button>

            {applyMessage && (
              <p className="mt-3 text-sm text-gray-600" role="status">
                {applyMessage}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

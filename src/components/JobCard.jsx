import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock3,
  Bookmark,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

import { useAuth } from "../auth/AuthContext";
import { getSavedJobs, toggleSavedJob } from "../utils/seekerStorage";

export default function JobCard({ job, onSave, saved }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (typeof saved === "boolean") {
      setIsSaved(saved);
      return;
    }

    if (user?.role === "JOB_SEEKER") {
      const savedJobs = getSavedJobs(user.id) || [];

      setIsSaved(
        savedJobs.some(
          (item) =>
            String(typeof item === "object" ? item.id : item) ===
            String(job.id),
        ),
      );
    } else {
      setIsSaved(false);
    }
  }, [user, job.id, saved]);

  const handleSave = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(`/jobs/${job.id}`)}`);
      return;
    }

    if (user.role !== "JOB_SEEKER") {
      return;
    }

    const nextSaved = !isSaved;

    toggleSavedJob(user.id, job.id);
    setIsSaved(nextSaved);

    if (onSave) {
      onSave(job, nextSaved);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-soft hover:border-blue-200 transition-all duration-300">
      <div className="flex justify-between items-start">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            job.color || "bg-blue-50"
          }`}
        >
          {typeof job.logo === "string" && job.logo.trim() ? (
            <span className="text-sm font-extrabold text-blue-700">
              {job.logo}
            </span>
          ) : (
            <Briefcase size={23} className="text-blue-700" />
          )}
        </div>

        <button
          type="button"
          onClick={handleSave}
          aria-label={isSaved ? "Remove saved job" : "Save job"}
          aria-pressed={isSaved}
          className="rounded-full p-2 hover:bg-gray-100 transition"
        >
          <Bookmark
            size={19}
            className={
              isSaved ? "fill-blue-700 text-blue-700" : "text-gray-500"
            }
          />
        </button>
      </div>

      <div className="mt-5">
        {job.featured && (
          <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
            Featured Job
          </span>
        )}

        <Link to={`/jobs/${job.id}`}>
          <h3 className="text-lg font-bold text-slate-900 hover:text-blue-700 transition">
            {job.title}
          </h3>
        </Link>

        <p className="text-sm text-slate-500 mt-1">{job.company}</p>
      </div>

      <div className="flex flex-wrap gap-3 mt-5 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin size={14} />
          {job.location}
        </span>

        <span className="flex items-center gap-1">
          <Briefcase size={14} />
          {job.type}
        </span>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center gap-2">
        <div>
          <p className="text-xs text-slate-400">Salary</p>
          <p className="font-bold text-slate-800 text-sm">
            {job.salary || "Negotiable"}
          </p>
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="flex items-center gap-1 text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          Details <ArrowUpRight size={16} />
        </Link>
      </div>

      <p className="text-xs text-slate-400 mt-4 flex items-center gap-1">
        <Clock3 size={13} />
        {job.posted || "Recently posted"}
      </p>
    </div>
  );
}

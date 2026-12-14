import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import {
  getEmployerJobById,
  saveEmployerJob,
} from "../../utils/employerStorage";

const initialForm = {
  title: "",
  category: "",
  location: "",
  type: "Full-time",
  experience: "",
  salary: "",
  deadline: "",
  description: "",
  responsibilities: "",
  requirements: "",
};

export default function EditJob() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const job = getEmployerJobById(user.id, id);

    if (job) {
      setForm({
        ...initialForm,
        title: job.title || "",
        category: job.category || "",
        location: job.location || "",
        type: job.type || "Full-time",
        experience: job.experience || "",
        salary: job.salary || "",
        deadline: job.deadline || "",
        description: job.description || "",
        responsibilities: job.responsibilities || "",
        requirements: job.requirements || "",
      });
    } else {
      setError("Job not found or you don't have permission to edit it.");
    }
  }, [id, user.id]);

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.location.trim() ||
      !form.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      form.deadline &&
      new Date(`${form.deadline}T00:00:00`) <
        new Date(new Date().toDateString())
    ) {
      setError("Please choose a future application deadline.");
      return;
    }

    setSaving(true);

    try {
      const result = saveEmployerJob(
        user.id,
        {
          ...form,
          title: form.title.trim(),
          location: form.location.trim(),
          description: form.description.trim(),
        },
        id,
      );

      if (result?.success) {
        navigate("/employer/jobs", {
          state: { message: "Job updated successfully." },
        });
      } else {
        setError(result?.message || "Unable to update this job.");
      }
    } catch {
      setError("Something went wrong while updating the job.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

  if (!form) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <p className="text-sm text-gray-600">{error || "Loading job..."}</p>

        {error && (
          <button
            onClick={() => navigate("/employer/jobs")}
            className="mt-4 text-sm font-semibold text-primary-600"
          >
            Back to Manage Jobs
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Edit Job</h1>
        <p className="mt-1 text-sm text-gray-500">
          Update your job listing details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-700 sm:col-span-2">
            Job Title *
            <input
              required
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Category
            <input
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Location *
            <input
              required
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Employment Type
            <select
              value={form.type}
              onChange={(e) => update("type", e.target.value)}
              className={inputClass}
            >
              {[
                "Full-time",
                "Part-time",
                "Contract",
                "Internship",
                "Remote",
                "Freelance",
              ].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-gray-700">
            Experience
            <input
              value={form.experience}
              onChange={(e) => update("experience", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Salary
            <input
              value={form.salary}
              onChange={(e) => update("salary", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Deadline
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={form.deadline}
              onChange={(e) => update("deadline", e.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-gray-700">
          Description *
          <textarea
            required
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Responsibilities
          <textarea
            rows={4}
            value={form.responsibilities}
            onChange={(e) => update("responsibilities", e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Requirements
          <textarea
            rows={4}
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            className={inputClass}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/employer/jobs")}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

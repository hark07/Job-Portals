import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Info } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { saveEmployerJob } from "../../utils/employerStorage";
import { categories } from "../../data/categories";

const initialForm = {
  title: "",
  category: "",
  location: "",
  type: "Full-time",
  experience: "",
  salary: "",
  deadline: "",
  description: "",
  requirements: "",
  responsibilities: "",
};

export default function PostJob() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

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
      !form.category ||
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
      const result = saveEmployerJob(user.id, {
        ...form,
        title: form.title.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
        company: user.company || user.companyName || user.name || "Company",
        salary: form.salary.trim() || "Negotiable",
      });

      if (result?.success) {
        navigate("/employer/jobs", {
          state: {
            message: "Your job has been submitted successfully.",
          },
        });
      } else {
        setError(result?.message || "Unable to publish this job.");
      }
    } catch {
      setError("Something went wrong while posting your job.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Post a Job</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create a job listing and reach candidates across Nepal.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50 p-4">
        <Info className="mt-0.5 shrink-0 text-green-700" size={20} />

        <div>
          <h3 className="font-semibold text-green-800">Free Job Posting</h3>
          <p className="mt-1 text-sm text-green-700">
            There is no posting fee in this NepalJobs frontend demonstration.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-100 bg-white p-6"
      >
        <section>
          <h2 className="text-lg font-bold text-gray-900">
            Basic Job Information
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-gray-700 sm:col-span-2">
              Job Title *
              <input
                required
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. Senior Frontend Developer"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Job Category *
              <select
                required
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                className={inputClass}
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-gray-700">
              Job Location *
              <input
                required
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Kathmandu"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Employment Type *
              <select
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
                className={inputClass}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
                <option>Remote</option>
                <option>Freelance</option>
              </select>
            </label>

            <label className="text-sm font-medium text-gray-700">
              Experience Required
              <select
                value={form.experience}
                onChange={(e) => update("experience", e.target.value)}
                className={inputClass}
              >
                <option value="">Select experience</option>
                <option>Freshers</option>
                <option>1–2 years</option>
                <option>2–3 years</option>
                <option>3–5 years</option>
                <option>5–8 years</option>
                <option>8+ years</option>
              </select>
            </label>

            <label className="text-sm font-medium text-gray-700">
              Salary
              <input
                value={form.salary}
                onChange={(e) => update("salary", e.target.value)}
                placeholder="e.g. NPR 40,000–60,000/month"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Application Deadline
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={form.deadline}
                onChange={(e) => update("deadline", e.target.value)}
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        <section className="space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Job Description</h2>

          <label className="block text-sm font-medium text-gray-700">
            Description *
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the role and what the successful candidate will do..."
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Responsibilities
            <textarea
              rows={4}
              value={form.responsibilities}
              onChange={(e) => update("responsibilities", e.target.value)}
              placeholder="List the main responsibilities..."
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Requirements
            <textarea
              rows={4}
              value={form.requirements}
              onChange={(e) => update("requirements", e.target.value)}
              placeholder="List qualifications, skills, and experience..."
              className={inputClass}
            />
          </label>
        </section>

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
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={17} />
            {saving ? "Submitting..." : "Publish Job"}
          </button>
        </div>
      </form>
    </div>
  );
}

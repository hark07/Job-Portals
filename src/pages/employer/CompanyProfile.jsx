import { useState } from "react";
import { Building2, Save } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import {
  getCompanyProfile,
  saveCompanyProfile,
} from "../../utils/employerStorage";

export default function CompanyProfile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(() =>
    getCompanyProfile(user.id, user),
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const update = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
    setMessage("");
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!profile.companyName?.trim()) {
      setError("Please enter your company name.");
      return;
    }

    try {
      saveCompanyProfile(user.id, {
        ...profile,
        companyName: profile.companyName.trim(),
      });

      setMessage("Company profile saved successfully.");
    } catch {
      setError("Unable to save company profile. Please try again.");
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Company Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Tell job seekers about your organization.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-100 bg-white p-6"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-primary-50 text-primary-600">
            {profile.logo ? (
              <img
                src={profile.logo}
                alt="Company logo"
                className="h-full w-full object-cover"
              />
            ) : (
              <Building2 size={30} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-900">Company Information</h2>
            <p className="mt-1 text-sm text-gray-500">
              Add your company details and public contact information.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-700">
            Company Name *
            <input
              required
              value={profile.companyName || ""}
              onChange={(e) => update("companyName", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Industry
            <input
              value={profile.industry || ""}
              onChange={(e) => update("industry", e.target.value)}
              placeholder="e.g. Information Technology"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Website
            <input
              type="url"
              value={profile.website || ""}
              onChange={(e) => update("website", e.target.value)}
              placeholder="https://example.com"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Company Location
            <input
              value={profile.location || ""}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Kathmandu, Nepal"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Contact Email
            <input
              type="email"
              value={profile.email || ""}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Phone Number
            <input
              type="tel"
              value={profile.phone || ""}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+977 98XXXXXXXX"
              className={inputClass}
            />
          </label>

          <label className="text-sm font-medium text-gray-700 sm:col-span-2">
            Company Size
            <select
              value={profile.size || ""}
              onChange={(e) => update("size", e.target.value)}
              className={inputClass}
            >
              <option value="">Select company size</option>
              <option>1–10 employees</option>
              <option>11–50 employees</option>
              <option>51–200 employees</option>
              <option>201–500 employees</option>
              <option>500+ employees</option>
            </select>
          </label>

          <label className="text-sm font-medium text-gray-700 sm:col-span-2">
            Company Description
            <textarea
              rows={5}
              value={profile.description || ""}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe your organization, its mission, and what makes it a great place to work..."
              className={inputClass}
            />
          </label>
        </div>

        {message && (
          <p
            role="status"
            className="mt-5 rounded-xl bg-green-50 p-3 text-sm text-green-700"
          >
            {message}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <Save size={17} />
            Save Company Profile
          </button>
        </div>
      </form>
    </div>
  );
}

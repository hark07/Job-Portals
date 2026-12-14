import { useState } from "react";
import { Camera, Save, UserRound } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { getSeekerProfile, saveSeekerProfile } from "../../utils/seekerStorage";

export default function SeekerProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(() => getSeekerProfile(user));
  const [message, setMessage] = useState("");

  const updateField = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image file.");
      return;
    }

    if (file.size > 500 * 1024) {
      setMessage("Please choose an image smaller than 500 KB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateField("photo", reader.result);
      setMessage("");
    };

    reader.onerror = () => {
      setMessage("Unable to read this image. Please try another file.");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    saveSeekerProfile(user.id, profile);
    setMessage("Your profile has been saved successfully.");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Keep your professional information up to date.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Personal Information
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-primary-50 text-primary-600">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={38} />
              )}
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                <Camera size={17} /> Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhoto}
                />
              </label>
              <p className="mt-2 text-xs text-gray-400">
                Image file, maximum 500 KB.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-gray-700">
              Full Name
              <input
                required
                value={profile.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Email Address
              <input
                type="email"
                required
                value={profile.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Phone Number
              <input
                value={profile.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+977 98XXXXXXXX"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Location
              <input
                value={profile.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="Kathmandu, Nepal"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Professional Information
          </h2>

          <div className="mt-6 space-y-5">
            <label className="block text-sm font-medium text-gray-700">
              Professional Headline
              <input
                value={profile.headline}
                onChange={(e) => updateField("headline", e.target.value)}
                placeholder="e.g. Frontend Developer | React Specialist"
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              About Me
              <textarea
                rows={4}
                value={profile.bio}
                onChange={(e) => updateField("bio", e.target.value)}
                placeholder="Write a short professional introduction..."
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Skills
              <input
                value={(profile.skills || []).join(", ")}
                onChange={(e) =>
                  updateField(
                    "skills",
                    e.target.value
                      .split(",")
                      .map((skill) => skill.trim())
                      .filter(Boolean),
                  )
                }
                placeholder="React, JavaScript, Communication"
                className={inputClass}
              />
              <span className="mt-1 block text-xs text-gray-400">
                Separate skills with commas.
              </span>
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Education
              <textarea
                rows={2}
                value={profile.education}
                onChange={(e) => updateField("education", e.target.value)}
                placeholder="Your degree, institution, and graduation year"
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Work Experience
              <textarea
                rows={3}
                value={profile.experience}
                onChange={(e) => updateField("experience", e.target.value)}
                placeholder="Describe your previous work experience..."
                className={inputClass}
              />
            </label>
          </div>
        </section>

        {message && (
          <p
            role="status"
            className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
          >
            {message}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <Save size={17} /> Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, LogOut, Save } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";

export default function SeekerSettings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [savedSettings] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(`nepaljobs_settings_${user.id}`) || "{}",
      );
    } catch {
      return {};
    }
  });

  const [emailAlerts, setEmailAlerts] = useState(
    savedSettings.emailAlerts ?? true,
  );

  const [jobAlerts, setJobAlerts] = useState(savedSettings.jobAlerts ?? true);

  const [message, setMessage] = useState("");

  const saveSettings = (event) => {
    event.preventDefault();

    const settings = {
      emailAlerts,
      jobAlerts,
    };

    localStorage.setItem(
      `nepaljobs_settings_${user.id}`,
      JSON.stringify(settings),
    );

    setMessage("Your preferences have been saved successfully.");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your preferences and account.
        </p>
      </div>

      <form
        onSubmit={saveSettings}
        className="rounded-2xl border border-gray-100 bg-white p-6"
      >
        <h2 className="text-lg font-bold text-gray-900">
          Notification Preferences
        </h2>

        <div className="mt-6 space-y-5">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800">Email Notifications</p>

              <p className="mt-1 text-sm text-gray-500">
                Receive account and application updates.
              </p>
            </div>

            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(event) => setEmailAlerts(event.target.checked)}
              className="h-5 w-5 accent-primary-600"
            />
          </label>

          <div className="border-t border-gray-100" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800">Job Alerts</p>

              <p className="mt-1 text-sm text-gray-500">
                Receive alerts about new job opportunities.
              </p>
            </div>

            <input
              type="checkbox"
              checked={jobAlerts}
              onChange={(event) => setJobAlerts(event.target.checked)}
              className="h-5 w-5 accent-primary-600"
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

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <Save size={17} />
          Save Preferences
        </button>
      </form>

      <section className="rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
            <LockKeyhole size={21} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">Account Information</h2>

            <p className="mt-1 text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Password changes and account recovery are not connected to a server in
          this frontend demo.
        </p>
      </section>

      <section className="rounded-2xl border border-red-100 bg-white p-6">
        <h2 className="font-bold text-gray-900">Sign Out</h2>

        <p className="mt-1 text-sm text-gray-500">
          Sign out of your NepalJobs account on this browser.
        </p>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <LogOut size={17} />
          Logout
        </button>
      </section>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Bell, Save } from "lucide-react";
import { useAuth } from "../../auth/AuthContext";

export default function EmployerSettings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const key = `nepaljobs_employer_settings_${user.id}`;

  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));

      return {
        applicationAlerts: saved?.applicationAlerts ?? true,
        productUpdates: saved?.productUpdates ?? false,
      };
    } catch {
      return {
        applicationAlerts: true,
        productUpdates: false,
      };
    }
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const update = (field, value) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));

    setMessage("");
    setError("");
  };

  const save = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(key, JSON.stringify(settings));
      setMessage("Your preferences have been saved.");
      setError("");
    } catch {
      setError("Unable to save settings. Please try again.");
      setMessage("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Employer Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your employer account preferences.
        </p>
      </div>

      <form
        onSubmit={save}
        className="rounded-2xl border border-gray-100 bg-white p-6"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              Notification Preferences
            </h2>
            <p className="text-sm text-gray-500">
              Choose which notifications you want to receive.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800">
                New Application Alerts
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Get notified when someone applies to your jobs.
              </p>
            </div>

            <input
              type="checkbox"
              checked={settings.applicationAlerts}
              onChange={(e) => update("applicationAlerts", e.target.checked)}
              className="h-5 w-5 accent-primary-600"
            />
          </label>

          <div className="border-t border-gray-100" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800">Product Updates</p>
              <p className="mt-1 text-sm text-gray-500">
                Receive updates about NepalJobs features.
              </p>
            </div>

            <input
              type="checkbox"
              checked={settings.productUpdates}
              onChange={(e) => update("productUpdates", e.target.checked)}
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

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <Save size={17} />
          Save Settings
        </button>
      </form>

      <section className="rounded-2xl border border-gray-100 bg-white p-6">
        <h2 className="font-bold text-gray-900">Employer Account</h2>

        <p className="mt-2 text-sm text-gray-500">Signed in as {user?.email}</p>

        <p className="mt-1 text-sm text-gray-500">
          Account settings and authentication are currently handled locally in
          this frontend demo.
        </p>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <LogOut size={17} />
          Logout
        </button>
      </section>
    </div>
  );
}

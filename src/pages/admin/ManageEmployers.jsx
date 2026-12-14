import { useState } from "react";
import { Building2, ShieldCheck, ShieldX } from "lucide-react";
import {
  getAdminUsers,
  getAdminCompanies,
  updateEmployerVerification,
} from "../../utils/adminStorage";

export default function ManageEmployers() {
  const [users, setUsers] = useState(() =>
    getAdminUsers().filter((user) => user.role === "EMPLOYER"),
  );

  const companies = getAdminCompanies();

  const refresh = () => {
    setUsers(getAdminUsers().filter((user) => user.role === "EMPLOYER"));
  };

  const setVerification = (userId, status) => {
    updateEmployerVerification(userId, status);
    refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Employer Verification
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review employer information and manage verification labels.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {users.length ? (
          <div className="divide-y divide-gray-100">
            {users.map((employer) => {
              const company = companies[employer.id] || {};
              const status = employer.verificationStatus || "NOT_VERIFIED";

              return (
                <article
                  key={employer.id}
                  className="flex flex-col justify-between gap-5 p-5 lg:flex-row lg:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <Building2 size={23} />
                    </div>

                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {company.companyName ||
                          employer.company ||
                          employer.name}
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        {employer.name} · {employer.email}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {company.industry || "Industry not provided"}
                        {company.location ? ` · ${company.location}` : ""}
                      </p>
                      {company.website && (
                        <p className="mt-1 break-all text-xs text-primary-600">
                          {company.website}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        status === "VERIFIED"
                          ? "bg-green-50 text-green-700"
                          : status === "REJECTED"
                            ? "bg-red-50 text-red-700"
                            : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {status.replaceAll("_", " ")}
                    </span>

                    <button
                      onClick={() => setVerification(employer.id, "VERIFIED")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                    >
                      <ShieldCheck size={15} /> Verify
                    </button>

                    <button
                      onClick={() => setVerification(employer.id, "REJECTED")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <ShieldX size={15} /> Reject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="p-12 text-center text-sm text-gray-500">
            No employer accounts registered yet.
          </p>
        )}
      </div>
    </div>
  );
}

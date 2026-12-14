import { useState } from "react";
import { Search, UserRound, ShieldBan, ShieldCheck } from "lucide-react";
import { getAdminUsers, updateUserStatus } from "../../utils/adminStorage";

export default function ManageUsers() {
  const [users, setUsers] = useState(() => getAdminUsers());
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("ALL");

  const refresh = () => setUsers(getAdminUsers());

  const filteredUsers = users.filter((user) => {
    const matchesRole = role === "ALL" || user.role === role;
    const term = search.toLowerCase();

    const matchesSearch =
      (user.name || "").toLowerCase().includes(term) ||
      (user.email || "").toLowerCase().includes(term) ||
      (user.company || "").toLowerCase().includes(term);

    return matchesRole && matchesSearch;
  });

  const toggleStatus = (user) => {
    if (user.role === "ADMIN") return;

    const nextStatus = user.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED";

    updateUserStatus(user.id, nextStatus);
    refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>
        <p className="mt-1 text-sm text-gray-500">
          View registered users and manage their account status.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or company..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-primary-500"
          />
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500"
        >
          <option value="ALL">All Roles</option>
          <option value="JOB_SEEKER">Job Seekers</option>
          <option value="EMPLOYER">Employers</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        {filteredUsers.length ? (
          <div className="divide-y divide-gray-100">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                    <UserRound size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">
                      {user.name || "Unnamed User"}
                    </p>
                    <p className="mt-1 break-all text-sm text-gray-500">
                      {user.email}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {(user.role || "UNKNOWN").replaceAll("_", " ")}
                      {user.company ? ` · ${user.company}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      user.status === "SUSPENDED"
                        ? "bg-red-50 text-red-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {user.status || "ACTIVE"}
                  </span>

                  {user.role !== "ADMIN" && (
                    <button
                      onClick={() => toggleStatus(user)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                        user.status === "SUSPENDED"
                          ? "border-green-200 text-green-700 hover:bg-green-50"
                          : "border-red-200 text-red-600 hover:bg-red-50"
                      }`}
                    >
                      {user.status === "SUSPENDED" ? (
                        <>
                          <ShieldCheck size={15} /> Reactivate
                        </>
                      ) : (
                        <>
                          <ShieldBan size={15} /> Suspend
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-12 text-center text-sm text-gray-500">
            No users match your search.
          </p>
        )}
      </div>
    </div>
  );
}

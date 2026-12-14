import { Link } from "react-router-dom";
import { MapPin, BriefcaseBusiness } from "lucide-react";

export default function CompanyCard({ company }) {
  const initials = (company.name || "Company")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-soft hover:border-blue-200 transition">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-lg font-extrabold text-blue-700">
          {initials}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 truncate">{company.name}</h3>
          <p className="text-xs text-slate-500">
            {company.industry || "Industry not specified"}
          </p>
        </div>
      </div>

      <p className="text-sm text-slate-500 mt-5 leading-6">
        {company.description || "Explore career opportunities at this company."}
      </p>

      <div className="flex flex-wrap justify-between items-center gap-3 mt-5 pt-4 border-t">
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <MapPin size={14} />
          {company.location || "Nepal"}
        </span>

        <span className="flex items-center gap-1 text-xs font-bold text-blue-700">
          <BriefcaseBusiness size={14} />
          {company.jobs ?? 0} Jobs
        </span>
      </div>

      <Link
        to={`/jobs?company=${encodeURIComponent(company.name)}`}
        className="block text-center mt-5 py-2.5 rounded-lg bg-blue-50 text-blue-700 font-bold text-sm hover:bg-blue-100 transition"
      >
        View Open Positions
      </Link>
    </div>
  );
}

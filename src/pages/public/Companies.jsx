import { useMemo, useState } from "react";
import { Search, Building2 } from "lucide-react";
import { companies } from "../../data/companies";
import CompanyCard from "../../components/CompanyCard";

export default function Companies() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return companies;

    return companies.filter((company) =>
      `${company.name || ""} ${company.industry || ""} ${company.location || ""}`
        .toLowerCase()
        .includes(query),
    );
  }, [search]);

  return (
    <div className="animate-in">
      <section className="bg-[#102C50] py-16 text-white">
        <div className="container-width">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-widest">
            Discover employers
          </p>

          <h1 className="font-display text-4xl font-extrabold mt-3">
            Explore Top Companies
          </h1>

          <p className="text-blue-100/70 mt-3">
            Discover great organizations and find your next career opportunity.
          </p>

          <div className="max-w-xl mt-8 flex items-center gap-3 bg-white rounded-xl px-4 py-2">
            <Search size={20} className="text-blue-700 shrink-0" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search companies or industries..."
              aria-label="Search companies"
              className="w-full py-3 text-sm text-slate-900 outline-none"
            />
          </div>
        </div>
      </section>

      <section className="container-width py-14">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold">Companies Hiring</h2>

            <p className="text-sm text-slate-500 mt-2">
              {filtered.length} companies found
            </p>
          </div>

          <Building2 className="text-blue-700" size={28} />
        </div>

        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white border rounded-2xl p-14">
            <Building2 size={42} className="mx-auto text-slate-300" />

            <h3 className="font-bold text-xl mt-4">No companies found</h3>

            <p className="text-slate-500 text-sm mt-2">
              Try another company name or industry.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg text-sm font-bold"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

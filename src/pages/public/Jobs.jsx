import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  BriefcaseBusiness,
} from "lucide-react";

import { categories } from "../../data/categories";
import { getAllJobs } from "../../utils/allJobs";
import JobCard from "../../components/JobCard";

const locations = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Chitwan",
  "Biratnagar",
  "Remote",
];

const jobTypes = ["Full Time", "Part Time", "Remote", "Internship", "Contract"];

export default function Jobs() {
  const [params] = useSearchParams();

  const [keyword, setKeyword] = useState(params.get("keyword") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [company, setCompany] = useState(params.get("company") || "");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("latest");
  const [mobileFilters, setMobileFilters] = useState(false);

  const allJobs = useMemo(() => getAllJobs(), []);

  const filteredJobs = useMemo(() => {
    let result = [...allJobs];

    if (keyword.trim()) {
      const query = keyword.trim().toLowerCase();

      result = result.filter((job) =>
        [job.title, job.company, job.category, job.description, job.location]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query),
      );
    }

    if (location) {
      result = result.filter((job) =>
        (job.location || "").toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (category) {
      result = result.filter(
        (job) => (job.category || "").toLowerCase() === category.toLowerCase(),
      );
    }

    if (company.trim()) {
      result = result.filter((job) =>
        (job.company || "").toLowerCase().includes(company.toLowerCase()),
      );
    }

    if (type) {
      result = result.filter(
        (job) => (job.type || "").toLowerCase() === type.toLowerCase(),
      );
    }

    if (sort === "salary") {
      result.sort((a, b) => {
        const salaryA = Number(
          String(a.salary || "")
            .replace(/,/g, "")
            .match(/\d+/)?.[0] || 0,
        );

        const salaryB = Number(
          String(b.salary || "")
            .replace(/,/g, "")
            .match(/\d+/)?.[0] || 0,
        );

        return salaryB - salaryA;
      });
    } else {
      result.reverse();
    }

    return result;
  }, [allJobs, keyword, location, category, company, type, sort]);

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setCategory("");
    setCompany("");
    setType("");
    setSort("latest");
  };

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold mb-3">Location</h3>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border rounded-lg p-3 text-sm bg-white"
        >
          <option value="">All Locations</option>

          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-bold mb-3">Category</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={!category}
              onChange={() => setCategory("")}
              className="accent-blue-700"
            />
            All Categories
          </label>

          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                checked={category === cat.name}
                onChange={() => setCategory(cat.name)}
                className="accent-blue-700"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold mb-3">Job Type</h3>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input
              type="radio"
              name="type"
              checked={!type}
              onChange={() => setType("")}
              className="accent-blue-700"
            />
            All Types
          </label>

          {jobTypes.map((item) => (
            <label
              key={item}
              className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer"
            >
              <input
                type="radio"
                name="type"
                checked={type === item}
                onChange={() => setType(item)}
                className="accent-blue-700"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="w-full border border-blue-200 text-blue-700 rounded-lg py-3 text-sm font-bold hover:bg-blue-50"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="animate-in">
      <section className="bg-[#102C50] py-12 text-white">
        <div className="container-width">
          <h1 className="font-display text-3xl md:text-4xl font-extrabold">
            Find Your Next Opportunity
          </h1>

          <p className="text-blue-100/70 mt-3">
            Explore career opportunities across Nepal.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-white rounded-xl p-2 mt-7 flex flex-col md:flex-row gap-2 max-w-4xl"
          >
            <div className="flex items-center gap-3 flex-1 px-3">
              <Search className="text-blue-700 shrink-0" size={20} />

              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title, keyword or company"
                aria-label="Search jobs"
                className="w-full py-3 text-sm text-slate-800 outline-none"
              />
            </div>

            <div className="flex items-center gap-3 flex-1 px-3 border-t md:border-t-0 md:border-l">
              <MapPin className="text-blue-700 shrink-0" size={20} />

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Filter by location"
                className="w-full py-3 bg-white text-sm text-slate-600 outline-none"
              >
                <option value="">All Locations</option>

                {locations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </form>
        </div>
      </section>

      <div className="container-width py-12">
        <div className="flex items-center justify-between mb-7 gap-4">
          <div>
            <h2 className="text-xl font-bold">Available Jobs</h2>

            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredJobs.length} opportunities
            </p>

            {company && (
              <p className="text-xs text-blue-700 mt-1">
                Company filter: {company}
              </p>
            )}
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFilters((current) => !current)}
              className="lg:hidden border rounded-lg px-3 py-2 flex gap-2 items-center text-sm"
              aria-expanded={mobileFilters}
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort jobs"
              className="border rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="latest">Latest First</option>
              <option value="salary">Highest Salary</option>
            </select>
          </div>
        </div>

        {mobileFilters && (
          <div className="lg:hidden bg-white border rounded-xl p-5 mb-6">
            <div className="flex justify-between mb-5">
              <h3 className="font-bold">Filters</h3>

              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <FilterContent />
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-7">
          <aside className="hidden lg:block bg-white border rounded-2xl p-5 h-fit sticky top-24">
            <h3 className="font-bold text-lg mb-6">Filter Jobs</h3>
            <FilterContent />
          </aside>

          <div className="lg:col-span-3">
            {filteredJobs.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-5">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="bg-white border rounded-2xl p-14 text-center">
                <BriefcaseBusiness
                  size={45}
                  className="mx-auto text-slate-300"
                />

                <h3 className="text-xl font-bold mt-5">No jobs found</h3>

                <p className="text-slate-500 text-sm mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-bold text-sm"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

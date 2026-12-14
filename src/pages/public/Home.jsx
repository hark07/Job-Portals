import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Users,
  BriefcaseBusiness,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Code,
  Landmark,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Settings,
  Palette,
  FolderOpen,
} from "lucide-react";

import { categories } from "../../data/categories";
import { companies } from "../../data/companies";
import { getAllJobs } from "../../utils/allJobs";

import JobCard from "../../components/JobCard";
import CompanyCard from "../../components/CompanyCard";

const categoryIcons = {
  Code,
  Landmark,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Settings,
  Palette,
};

export default function Home() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const allJobs = useMemo(() => getAllJobs(), []);

  const featuredJobs = allJobs.filter(
    (job) => job.featured && job.status !== "PAUSED",
  );

  const latestJobs = [...allJobs]
    .filter((job) => job.status !== "PAUSED")
    .reverse()
    .slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location) params.set("location", location);

    navigate(`/jobs?${params.toString()}`);
  };

  const stats = [
    { label: "Active Jobs", value: "1,200+", icon: BriefcaseBusiness },
    { label: "Companies", value: "350+", icon: Building2 },
    { label: "Job Seekers", value: "15,000+", icon: Users },
    { label: "Successful Hires", value: "2,500+", icon: ShieldCheck },
  ];

  return (
    <div className="animate-in">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#102C50]">
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="container-width relative py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 bg-white/10 text-blue-100 px-4 py-2 rounded-full text-xs font-bold mb-7">
              <ShieldCheck size={15} />
              Nepal's Career Opportunity Platform
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Find Your
              <span className="text-blue-400"> Dream Job </span>
              in Nepal
            </h1>

            <p className="text-blue-100/80 text-base sm:text-lg mt-6 leading-8 max-w-2xl mx-auto">
              Discover career opportunities from companies across Nepal. Your
              next big opportunity starts here.
            </p>

            {/* SEARCH */}
            <form
              onSubmit={handleSearch}
              className="mt-10 bg-white rounded-2xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl"
            >
              <div className="flex items-center gap-3 px-4 flex-1">
                <Search className="text-blue-700 shrink-0" size={21} />

                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Job title, keyword or company"
                  aria-label="Job title, keyword or company"
                  className="w-full py-4 text-sm text-slate-800 outline-none"
                />
              </div>

              <div className="hidden md:block w-px bg-slate-200 my-2" />

              <div className="flex items-center gap-3 px-4 flex-1">
                <MapPin className="text-blue-700 shrink-0" size={21} />

                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  aria-label="Job location"
                  className="w-full py-4 text-sm text-slate-600 bg-white outline-none"
                >
                  <option value="">All Locations</option>
                  <option value="Kathmandu">Kathmandu</option>
                  <option value="Lalitpur">Lalitpur</option>
                  <option value="Bhaktapur">Bhaktapur</option>
                  <option value="Pokhara">Pokhara</option>
                  <option value="Chitwan">Chitwan</option>
                  <option value="Biratnagar">Biratnagar</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white px-9 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <Search size={18} />
                Search Jobs
              </button>
            </form>

            <div className="flex flex-wrap justify-center gap-3 mt-7 text-xs text-blue-100/80">
              <span>Popular searches:</span>

              {[
                "React Developer",
                "Accountant",
                "Marketing",
                "Remote Jobs",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setKeyword(item);
                    navigate(`/jobs?keyword=${encodeURIComponent(item)}`);
                  }}
                  className="underline underline-offset-4 hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-width -mt-8 relative z-10">
        <div className="bg-white shadow-soft rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 border border-slate-100">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.label} className="p-6 text-center">
                <div className="flex justify-center text-blue-700 mb-2">
                  <Icon size={23} />
                </div>

                <h3 className="font-display text-2xl font-extrabold text-slate-900">
                  {stat.value}
                </h3>

                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-width py-20">
        <div className="flex justify-between items-end mb-9">
          <div>
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">
              Explore opportunities
            </p>

            <h2 className="font-display text-3xl font-extrabold mt-2">
              Popular Categories
            </h2>

            <p className="text-slate-500 mt-2 text-sm">
              Find jobs in your preferred industry.
            </p>
          </div>

          <Link
            to="/jobs"
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-blue-700"
          >
            All Categories <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = categoryIcons[category.icon] || FolderOpen;

            return (
              <Link
                key={category.id}
                to={`/jobs?category=${encodeURIComponent(category.name)}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-soft transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 group-hover:scale-110 transition">
                  <Icon size={24} />
                </div>

                <h3 className="font-bold mt-4 text-sm group-hover:text-blue-700">
                  {category.name}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  {category.count ?? 0} Opportunities
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="bg-blue-50/70 py-20">
        <div className="container-width">
          <div className="flex justify-between items-end mb-9">
            <div>
              <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">
                Handpicked for you
              </p>

              <h2 className="font-display text-3xl font-extrabold mt-2">
                Featured Jobs
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Explore exciting opportunities from top employers.
              </p>
            </div>

            <Link
              to="/jobs"
              className="hidden sm:flex items-center gap-2 text-sm font-bold text-blue-700"
            >
              View All <ArrowRight size={17} />
            </Link>
          </div>

          {featuredJobs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredJobs.slice(0, 6).map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="bg-white border rounded-2xl p-10 text-center">
              <BriefcaseBusiness size={36} className="mx-auto text-slate-300" />
              <p className="text-slate-500 mt-3">
                No featured jobs are available right now.
              </p>
              <Link
                to="/jobs"
                className="inline-block mt-4 text-blue-700 font-bold text-sm"
              >
                Browse all jobs
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* LATEST JOBS */}
      <section className="container-width py-20">
        <div className="flex justify-between items-end mb-9">
          <div>
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">
              Recently added
            </p>

            <h2 className="font-display text-3xl font-extrabold mt-2">
              Latest Jobs
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Don't miss the newest career opportunities.
            </p>
          </div>

          <Link
            to="/jobs"
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-blue-700"
          >
            Browse All <ArrowRight size={17} />
          </Link>
        </div>

        {latestJobs.length > 0 ? (
          <div className="space-y-4">
            {latestJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:shadow-soft transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                    <Building2 size={25} />
                  </div>

                  <div>
                    <Link
                      to={`/jobs/${job.id}`}
                      className="font-bold text-slate-900 hover:text-blue-700"
                    >
                      {job.title}
                    </Link>

                    <p className="text-sm text-slate-500 mt-1">{job.company}</p>

                    <p className="text-xs text-slate-400 mt-2">
                      {job.location} · {job.type} · {job.posted}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <span className="text-sm font-bold">{job.salary}</span>

                  <Link
                    to={`/jobs/${job.id}`}
                    className="px-4 py-2.5 rounded-lg bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100"
                  >
                    View Job
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500 py-10">
            No jobs have been posted yet.
          </p>
        )}
      </section>

      {/* COMPANIES */}
      <section className="bg-white py-20">
        <div className="container-width">
          <div className="text-center mb-10">
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">
              Trusted employers
            </p>

            <h2 className="font-display text-3xl font-extrabold mt-2">
              Top Companies
            </h2>

            <p className="text-slate-500 mt-2 text-sm">
              Discover companies hiring across Nepal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {companies.slice(0, 6).map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      {/* EMPLOYER CTA */}
      <section className="container-width py-20">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-white overflow-hidden relative">
          <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full border-[40px] border-white/5" />

          <div className="relative max-w-xl">
            <span className="text-blue-200 font-bold text-xs uppercase tracking-widest">
              For employers
            </span>

            <h2 className="font-display text-3xl md:text-4xl font-extrabold mt-4">
              Find the Right Talent for Your Team
            </h2>

            <p className="text-blue-100/80 mt-4 leading-7">
              Reach talented candidates across Nepal. Create your employer
              account and post jobs for free.
            </p>

            <div className="flex flex-wrap gap-4 mt-6 text-xs text-blue-100">
              <span className="flex gap-2 items-center">
                <CheckCircle2 size={16} /> Free job posting
              </span>

              <span className="flex gap-2 items-center">
                <CheckCircle2 size={16} /> Manage applicants
              </span>
            </div>
          </div>

          <Link
            to="/register?role=EMPLOYER"
            className="relative shrink-0 bg-white text-blue-800 px-8 py-4 rounded-xl font-bold text-sm hover:bg-blue-50 flex items-center gap-2"
          >
            Post a Free Job <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

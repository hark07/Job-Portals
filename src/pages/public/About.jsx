import { Link } from "react-router-dom";
import {
  Target,
  Users,
  ShieldCheck,
  HeartHandshake,
  BriefcaseBusiness,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      text: "Make job opportunities accessible to everyone across Nepal.",
    },
    {
      icon: Users,
      title: "Our Community",
      text: "Connect employers and talented job seekers in one platform.",
    },
    {
      icon: ShieldCheck,
      title: "Trust & Transparency",
      text: "Promote transparent recruitment and responsible job listings.",
    },
    {
      icon: HeartHandshake,
      title: "Equal Opportunity",
      text: "Help candidates from different backgrounds discover opportunities.",
    },
  ];

  const stats = [
    ["1,200+", "Sample Jobs"],
    ["350+", "Sample Companies"],
    ["15,000+", "Sample Seekers"],
    ["100%", "Free Job Posting"],
  ];

  return (
    <div className="animate-in">
      <section className="bg-[#102C50] text-white py-20">
        <div className="container-width max-w-3xl mx-auto text-center px-4">
          <BriefcaseBusiness size={45} className="mx-auto text-blue-300" />

          <h1 className="font-display text-4xl md:text-5xl font-extrabold mt-6">
            About NepalJobs
          </h1>

          <p className="text-blue-100/80 leading-8 mt-6">
            We are building a platform that connects Nepal's talented workforce
            with meaningful career opportunities.
          </p>
        </div>
      </section>

      <section className="container-width py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-700 font-bold text-xs uppercase tracking-widest">
              Who We Are
            </p>

            <h2 className="font-display text-3xl font-extrabold mt-3">
              Making Recruitment Simpler for Nepal
            </h2>

            <p className="text-slate-500 leading-8 mt-5">
              NepalJobs is a concept job marketplace designed to bring job
              seekers and employers together. Our goal is to make discovering
              jobs, posting vacancies and managing applications easier.
            </p>

            <p className="text-slate-500 leading-8 mt-4">
              From fresh graduates to experienced professionals, we aim to make
              career opportunities easier to discover.
            </p>

            <Link
              to="/jobs"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-bold mt-7 transition"
            >
              Explore Jobs
            </Link>
          </div>

          <div className="bg-blue-50 rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {stats.map(([value, label]) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-5 sm:p-6 text-center"
                >
                  <h3 className="text-2xl font-extrabold text-blue-700">
                    {value}
                  </h3>

                  <p className="text-xs text-slate-500 mt-2">{label}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-400 text-center mt-5">
              Illustrative platform figures for this demo.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-extrabold">
              Our Core Values
            </h2>

            <p className="text-slate-500 text-sm mt-3">
              The principles behind our platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="border border-slate-200 rounded-2xl p-6 hover:shadow-soft transition"
              >
                <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                  <Icon size={23} />
                </div>

                <h3 className="font-bold mt-5">{title}</h3>

                <p className="text-sm text-slate-500 mt-3 leading-6">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

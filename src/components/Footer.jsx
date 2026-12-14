import { Link } from "react-router-dom";
import { BriefcaseBusiness, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    label: "f",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    label: "ig",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    label: "in",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#102C50] text-white mt-20">
      <div className="container-width py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div>
          <Link to="/" className="flex items-center gap-2">
            <BriefcaseBusiness size={28} />

            <span className="font-display text-2xl font-extrabold">
              NepalJobs
            </span>
          </Link>

          <p className="text-blue-100/70 text-sm mt-5 leading-7">
            Connecting talented professionals with great career opportunities
            across Nepal.
          </p>

          {/* Social Links */}
          <div className="flex gap-3 mt-6">
            {socialLinks.map(({ name, url, label }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-blue-600 transition font-bold text-sm"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Job Seekers */}
        <div>
          <h3 className="font-bold text-lg mb-5">For Job Seekers</h3>

          <div className="space-y-4 text-sm text-blue-100/70">
            <Link className="block hover:text-white transition" to="/jobs">
              Browse Jobs
            </Link>

            <Link className="block hover:text-white transition" to="/companies">
              Explore Companies
            </Link>

            <Link className="block hover:text-white transition" to="/register">
              Create Account
            </Link>

            <Link className="block hover:text-white transition" to="/login">
              Login
            </Link>
          </div>
        </div>

        {/* Employers */}
        <div>
          <h3 className="font-bold text-lg mb-5">For Employers</h3>

          <div className="space-y-4 text-sm text-blue-100/70">
            <Link
              className="block hover:text-white transition"
              to="/register?role=EMPLOYER"
            >
              Post a Job
            </Link>

            <Link
              className="block hover:text-white transition"
              to="/register?role=EMPLOYER"
            >
              Create Company Account
            </Link>

            <Link className="block hover:text-white transition" to="/login">
              Employer Login
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-5">Contact Us</h3>

          <div className="space-y-4 text-sm text-blue-100/70">
            <p className="flex gap-3 items-center">
              <MapPin size={17} className="shrink-0" />
              Kathmandu, Nepal
            </p>

            <p className="flex gap-3 items-center">
              <Mail size={17} className="shrink-0" />
              hello@nepaljobs.example
            </p>

            <p className="flex gap-3 items-center">
              <Phone size={17} className="shrink-0" />
              +977-9800000000
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-width py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-blue-100/60">
          <p>© {new Date().getFullYear()} NepalJobs. All rights reserved.</p>

          <p>Made with care in Nepal</p>
        </div>
      </div>
    </footer>
  );
}

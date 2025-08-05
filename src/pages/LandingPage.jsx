import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-base-200 text-base-content">
      {/* Navbar */}
      <nav className="navbar bg-gradient-to-r from-[#231758] to-[#121b67] shadow-md px-6">
        <div className="flex-1">
          <Link
            to="/"
            className="btn btn-ghost normal-case text-2xl font-extrabold tracking-wide"
          >
            ResumeX
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1 text-lg">
            <li>
              <details>
                <summary className="hover:text-primary">Products</summary>
                <ul className="p-2 bg-base-100 rounded-box z-50">
                  <li><Link to="/upload">Resume Analyzer</Link></li>
                  <li><Link to="/matcher">Job Matcher</Link></li>
                </ul>
              </details>
            </li>
            <li>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero min-h-[80vh] bg-gradient-to-r from-[#3b2d80] to-[#2a328b] text-white">
        <div className="hero-content text-center flex-col">
          <h1 className="text-5xl font-bold leading-tight">
            AI-Powered Resume Optimization
          </h1>
          <p className="py-6 max-w-xl text-gray-300">
            ResumeX analyzes your resume like a recruiter or ATS would.
            Identify weaknesses, improve your content, and optimize it in seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/upload" className="btn btn-secondary btn-wide">
              Get Started
            </Link>
            <a href="#features" className="btn btn-outline btn-accent btn-wide">
              See Features ↓
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-6 bg-base-100 text-center">
        <h2 className="text-4xl font-bold mb-12 text-white">Why Choose ResumeX?</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "ATS-Optimized",
              desc: "Ensure your resume passes filters used by top recruiters and companies.",
              color: "from-indigo-400 via-purple-400 to-pink-400",
              text: "text-indigo-600"
            },
            {
              title: "Real-Time Feedback",
              desc: "Get instant feedback and actionable suggestions on upload.",
              color: "from-green-400 via-emerald-300 to-blue-400",
              text: "text-green-600"
            },
            {
              title: "Privacy Focused",
              desc: "Your resume data is never stored. 100% private and secure.",
              color: "from-yellow-300 via-orange-400 to-pink-400",
              text: "text-yellow-600"
            }
          ].map(({ title, desc, color, text }, i) => (
            <div key={i} className="relative group">
              {/* Glow Layer */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${color} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition duration-500 z-0`} />
              
              {/* Card */}
              <div className="relative z-10 card bg-base-300 rounded-xl border border-gray-200 shadow-md hover:shadow-xl transition duration-300 ease-in-out">
                <div className="card-body items-center text-center p-6">
                  <h3 className={`card-title ${text} text-xl font-semibold`}>{title}</h3>
                  <p className="text-white-600">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer sm:footer-horizontal bg-base-300 text-base-content p-10">
        <nav>
          <h6 className="footer-title text-lg">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>

        <nav>
          <h6 className="footer-title text-lg">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
        </nav>

        <nav>
          <h6 className="footer-title text-lg">Social</h6>
          <div className="flex flex-wrap gap-4 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-600 text-2xl transition">
              <i className="fab fa-instagram" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-800 text-2xl transition">
              <i className="fab fa-linkedin" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black text-2xl transition">
              <i className="fab fa-github" />
            </a>
          </div>
        </nav>
      </footer>
    </div>
  );
}

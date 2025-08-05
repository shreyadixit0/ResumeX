// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "shreyadixit973@gmail.com" && password === "123") {
      alert("Login successful!");
      navigate("/upload");
    } else {
      alert("Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#231758] to-[#121b67] text-white flex flex-col items-center justify-center px-4">
      {/* Logo only */}
      <div className="text-3xl font-bold mb-8 text-white">ResumeX</div>

      <div className="bg-white text-gray-800 rounded-xl shadow-lg w-full max-w-md p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-[#231758]">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md px-4 py-2 bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#65071e]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md px-4 py-2 bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#65071e]"
            />
          </div>

          <button
            type="submit"
            className="btn w-full bg-[#65071e] text-white hover:bg-[#76030f]"
          >
            Log In
          </button>
        </form>

        <div className="divider">OR</div>

        <button
          onClick={() => alert("Google login not implemented")}
          className="flex items-center justify-center gap-3 w-full px-4 py-2 border border-gray-300 bg-white text-gray-800 rounded-md hover:shadow-md transition"
        >
          {/* Google "G" Logo */}
          <svg className="w-5 h-5" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#4285F4"
              d="M533.5 278.4c0-18.3-1.6-36-4.7-53.1H272v100.7h146.9c-6.4 34.6-25.7 63.9-54.6 83.4v69h88.3c51.7-47.6 81.9-117.8 81.9-200z"
            />
            <path
              fill="#34A853"
              d="M272 544.3c73.7 0 135.5-24.5 180.7-66.6l-88.3-69c-24.5 16.4-55.9 26-92.4 26-71.1 0-131.4-48.1-153.1-112.6H26v70.8c45.1 89.2 137.9 150.4 246 150.4z"
            />
            <path
              fill="#FBBC05"
              d="M118.9 322.1c-10.4-30.6-10.4-63.7 0-94.3V157H26c-36.3 72.5-36.3 157.8 0 230.3l92.9-70.8z"
            />
            <path
              fill="#EA4335"
              d="M272 107.7c39.9-.6 78.2 14 107.4 40.6l80.2-80.2C422.7 24.8 348.7-1.1 272 0 164 0 71.1 61.2 26 150.4l92.9 70.8C140.6 155.8 200.9 107.7 272 107.7z"
            />
          </svg>

          <span className="font-medium">Login with Google</span>
        </button>



        <p className="text-sm text-center text-gray-600">
          New here? <Link to="/register" className="link link-primary">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

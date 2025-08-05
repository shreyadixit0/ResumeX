import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ResumeUpload from "./components/ResumeUpload";
import ResumeResultPage from "./pages/ResumeResultPage";
import Login from "./pages/Login"; // ✅ New Login page
import LandingPage from "./pages/LandingPage"; // ✅ New Landing page
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/upload" element={<ResumeUploadWrapper />} />
        <Route path="/resume-result" element={<ResumeResultPage />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

// Upload wrapper with title (optional)
function ResumeUploadWrapper() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-10">
      <h1 className="text-4xl font-bold text-blue-900 mb-8">Upload Resume</h1>
      <ResumeUpload />
    </div>
  );
}

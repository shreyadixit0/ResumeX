import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResumeUpload() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeFile || !jdFile) {
      alert('Please upload both resume and job description.');
      return;
    }

    const mockResult = {
      name: "John Doe",
      email: "john@example.com",
      skills: ["JavaScript", "React", "Node.js"],
      experience: "3 years at XYZ Corp",
      atsScore: 68,
      suggestions: [
        "Add more keywords from the job description",
        "Include measurable achievements"
      ],
      strengths: [
        "Strong React background",
        "Clean resume format"
      ],
      weaknesses: [
        "No mention of leadership",
        "No GitHub/portfolio link"
      ],
      matchPercentage: 75,
      missingKeywords: ["TypeScript", "Agile", "Unit Testing"]
    };

    const fileURL = URL.createObjectURL(resumeFile);

    navigate('/resume-result', {
      state: {
        fileURL,
        result: mockResult
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-base-500 shadow-lg rounded-xl p-8 space-y-6 border border-gray-300"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Upload Resume & Job Description
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Resume (PDF/DOCX):
        </label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResumeFile(e.target.files[0])}
          className="w-full px-4 py-3 bg-white text-gray-800 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-800 mb-2">
          Job Description (PDF/TXT):
        </label>
        <input
          type="file"
          accept=".pdf,.txt"
          onChange={(e) => setJdFile(e.target.files[0])}
          className="w-full px-4 py-3 bg-white text-gray-800 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition duration-200"
      >
        Analyze Resume
      </button>
    </form>
  );
}


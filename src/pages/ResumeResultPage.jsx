// src/pages/ResumeResultPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FullPageResult from "../components/FullPageResult";

export default function ResumeResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state?.result;

  if (!result) {
    return (
      <div className="text-center text-red-600 mt-10 text-lg">
        No analysis result found. Please upload your resume again.
        <br />
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return <FullPageResult result={result} />;
}

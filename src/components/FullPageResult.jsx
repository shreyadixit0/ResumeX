// src/components/FullPageResult.jsx
import React from "react";
import ResumeResult from "./ResumeResult"; 
// import ResumePreview from "./ResumePreview";

export default function FullPageResult({ result }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <ResumeResult result={result} />
      </div>
    </div>
  );
}

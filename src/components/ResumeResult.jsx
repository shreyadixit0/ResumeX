// src/components/ResumeResult.jsx
import React from 'react';
import AnalysisChart from "./AnalysisChart"; 

export default function ResumeResult({ result }) {
  if (!result) {
    return (
      <div className="text-center text-gray-500 mt-6">
        No analysis data available.
      </div>
    );
  }

  const {
    atsScore,
    matchPercentage,
    strengths,
    weaknesses,
    suggestions,
  } = result;

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-800">ResumeX Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ATS Score */}
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">ATS Score</h3>
          <div className="text-4xl font-bold text-green-600">{atsScore}%</div>
        </div>

        {/* Match Percentage */}
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Match Percentage</h3>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className="bg-blue-600 h-4 rounded-full"
              style={{ width: `${matchPercentage}%` }}
            ></div>
          </div>
          <div className="text-blue-700 font-semibold text-right">{matchPercentage}%</div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Job Match Overview</h3>
        <div className="flex justify-center">
          <AnalysisChart matchPercentage={matchPercentage} />
        </div>
      </div>

      {/* Strengths, Weaknesses, Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Strengths */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="text-md font-bold text-green-700 mb-2">Strengths</h4>
          <ul className="list-disc list-inside text-green-800 space-y-1">
            {strengths?.length ? (
              strengths.map((str, i) => <li key={i}>{str}</li>)
            ) : (
              <li>No strengths detected.</li>
            )}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="text-md font-bold text-red-700 mb-2">Weaknesses</h4>
          <ul className="list-disc list-inside text-red-800 space-y-1">
            {weaknesses?.length ? (
              weaknesses.map((weak, i) => <li key={i}>{weak}</li>)
            ) : (
              <li>No weaknesses detected.</li>
            )}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="text-md font-bold text-yellow-700 mb-2">Suggestions</h4>
          <ul className="list-disc list-inside text-yellow-800 space-y-1">
            {suggestions?.length ? (
              suggestions.map((sug, i) => <li key={i}>{sug}</li>)
            ) : (
              <li>No suggestions at this time.</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

import React from "react";

export default function Home() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl font-bold mb-4">AI Startup Idea Evaluator</h1>
      <p className="text-lg mb-6">
        Enter your startup idea and get instant SWOT analysis, market size,
        competitors and viability score.
      </p>

      <textarea
        className="w-2/3 p-4 border rounded-lg"
        placeholder="Type your startup idea here..."
        rows="5"
      ></textarea>

      <div>
        <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg">
          Analyze Idea
        </button>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-semibold">Features</h2>
        <div className="grid grid-cols-3 gap-6 mt-6">
          <div className="p-4 shadow-lg rounded-lg">
            SWOT Analysis
          </div>
          <div className="p-4 shadow-lg rounded-lg">
            Market Size Estimation
          </div>
          <div className="p-4 shadow-lg rounded-lg">
            Competitor Analysis
          </div>
        </div>
      </div>
    </div>
  );
}

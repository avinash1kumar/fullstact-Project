import React from "react";

export default function About() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">About This Project</h1>

      <p className="mb-4">
        AI Startup Evaluator helps entrepreneurs validate startup ideas quickly.
        Users can type their idea and receive SWOT analysis, competitor research,
        market opportunity and viability score.
      </p>

      <h2 className="text-2xl font-semibold mt-6">Our Mission</h2>
      <p>
        To help founders make smarter decisions and avoid building products
        without market demand.
      </p>

      <h2 className="text-2xl font-semibold mt-6">Features</h2>
      <ul className="list-disc ml-6">
        <li>AI SWOT Analysis</li>
        <li>Market Size Estimation</li>
        <li>Competitor Research</li>
        <li>Idea Viability Score</li>
        <li>PDF Export</li>
      </ul>
    </div>
  );
}

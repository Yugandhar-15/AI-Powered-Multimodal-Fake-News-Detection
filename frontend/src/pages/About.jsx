

import React from "react";

function About() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">About Our Project</h1>

      <p className="text-slate-400 leading-8">
        AI-Powered Multimodal Fake News Detection and Verification
        System is a final-year B.Tech project designed to investigate
        potentially misleading digital information using Artificial
        Intelligence, Machine Learning, Natural Language Processing
        and Computer Vision.
      </p>

      <h2 className="text-xl font-bold mt-8 mb-4">Technologies</h2>

      <ul className="list-disc pl-6 text-slate-400 space-y-2">
        <li>React.js and Tailwind CSS</li>
        <li>Python and Flask</li>
        <li>Machine Learning and NLP</li>
        <li>OpenCV and Deep Learning</li>
        <li>SQLite Database</li>
      </ul>

      <h2 className="text-xl font-bold mt-8 mb-4">Research Datasets</h2>

      <ul className="list-disc pl-6 text-slate-400 space-y-2">
        <li>LIAR Dataset</li>
        <li>Fakeddit</li>
        <li>FakeNewsNet</li>
        <li>FaceForensics++</li>
        <li>PhishTank</li>
      </ul>
    </div>
  );
}

export default About;

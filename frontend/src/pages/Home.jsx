

import React from "react";
import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaLink,
  FaFileAlt,
  FaImage,
  FaVideo
} from "react-icons/fa";

function Home() {
  const modules = [
    { name: "URL Detection", path: "/url-detection", icon: <FaLink /> },
    { name: "Text Detection", path: "/text-detection", icon: <FaFileAlt /> },
    { name: "Image Detection", path: "/image-detection", icon: <FaImage /> },
    { name: "Video Detection", path: "/video-detection", icon: <FaVideo /> }
  ];

  return (
    <div className="p-8">

      <div className="text-center py-16">
        <FaShieldAlt className="text-purple-400 text-6xl mx-auto mb-6" />

        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          AI-Powered Multimodal
          <span className="block text-purple-400">
            Fake News Detection
          </span>
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto mb-8">
          Analyze URLs, text, images and videos using Artificial
          Intelligence and Machine Learning.
        </p>

        <Link
          to="/dashboard"
          className="inline-block bg-purple-600 px-8 py-3 rounded-xl hover:bg-purple-700"
        >
          Explore Dashboard
        </Link>
      </div>

      <h2 className="text-2xl font-bold mb-7">
        Detection Modules
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {modules.map((module) => (
          <Link
            to={module.path}
            key={module.path}
            className="bg-slate-900 border border-slate-800 p-8 rounded-xl hover:border-purple-500"
          >
            <div className="text-4xl text-purple-400 mb-4">
              {module.icon}
            </div>

            <h3 className="text-xl font-bold">
              {module.name}
            </h3>

            <p className="text-slate-400 mt-2">
              Open {module.name} module.
            </p>
          </Link>
        ))}

      </div>

    </div>
  );
}

export default Home;

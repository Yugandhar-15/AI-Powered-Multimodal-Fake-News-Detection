

import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaChartBar,
  FaLink,
  FaFileAlt,
  FaImage,
  FaVideo,
  FaHistory,
  FaInfoCircle,
  FaShieldAlt
} from "react-icons/fa";

function Sidebar() {
  const links = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Dashboard", path: "/dashboard", icon: <FaChartBar /> },
    { name: "URL Detection", path: "/url-detection", icon: <FaLink /> },
    { name: "Text Detection", path: "/text-detection", icon: <FaFileAlt /> },
    { name: "Image Detection", path: "/image-detection", icon: <FaImage /> },
    { name: "Video Detection", path: "/video-detection", icon: <FaVideo /> },
    { name: "History", path: "/history", icon: <FaHistory /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> }
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-5">

      <h1 className="text-xl font-bold text-purple-400 mb-10">
        <FaShieldAlt className="inline mr-2" />
        TruthAI
      </h1>

      <nav className="space-y-3">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-purple-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </nav>

    </aside>
  );
}

export default Sidebar;

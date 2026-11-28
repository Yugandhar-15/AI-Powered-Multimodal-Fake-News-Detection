

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaDatabase,
  FaCheckCircle,
  FaExclamationTriangle,
  FaQuestionCircle
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    real: 0,
    fake: 0,
    uncertain: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/dashboard/stats")
      .then(response => setStats(response.data))
      .catch(error => console.error("Dashboard error:", error))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { title: "Total Analyses", value: stats.total, icon: <FaDatabase /> },
    { title: "Real", value: stats.real, icon: <FaCheckCircle /> },
    { title: "Fake", value: stats.fake, icon: <FaExclamationTriangle /> },
    { title: "Uncertain", value: stats.uncertain, icon: <FaQuestionCircle /> }
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-3">Dashboard</h1>

      <p className="text-slate-400 mb-8">
        Overview of actual stored detection records.
      </p>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {cards.map((card) => (
            <div key={card.title} className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <div className="text-purple-400 text-3xl mb-4">
                {card.icon}
              </div>

              <h3 className="text-slate-400">{card.title}</h3>

              <p className="text-3xl font-bold mt-2">
                {card.value}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Dashboard;

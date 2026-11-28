
import { useState } from "react";
import axios from "axios";

function URLDetection() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeURL = async () => {
    if (!url.trim()) {
      setError("Please enter a website URL.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/analyze-url",
        { url: url }
      );

      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Cannot connect to the backend. Make sure Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-4xl font-bold">URL Detection</h1>

      <p className="mt-4 text-gray-400">
        Analyze suspicious websites and phishing URLs.
      </p>

      <div className="mt-10 rounded-xl border border-gray-700 bg-slate-900 p-10">
        <label className="text-xl">Enter Website URL</label>

        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="mt-5 w-full rounded-lg border border-gray-600 bg-slate-800 p-5 text-white outline-none"
        />

        <button
          onClick={analyzeURL}
          disabled={loading}
          className="mt-7 rounded-xl bg-purple-600 px-10 py-5 text-xl hover:bg-purple-700 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze URL"}
        </button>

        {error && (
          <p className="mt-5 text-red-400">{error}</p>
        )}

        {result && (
          <div className="mt-8 rounded-xl border border-gray-700 bg-slate-800 p-6">
            <h2 className="text-2xl font-bold">
              Analysis Result
            </h2>

            <p className="mt-4 break-all">
              URL: {result.url}
            </p>

            <p className="mt-3 text-xl">
              Risk: <strong>{result.risk}</strong>
            </p>

            <p className="mt-2">
              Risk Score: {result.risk_score}/100
            </p>

            <h3 className="mt-5 font-bold">Analysis Details:</h3>

            <ul className="mt-3 list-disc pl-6">
              {result.reasons.map((reason, index) => (
                <li key={index} className="mb-2">
                  {reason}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-gray-400">
              {result.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default URLDetection;


import { useState } from "react";
import axios from "axios";

function TextDetection() {

  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Analyze News Text
  const analyzeText = async () => {

    if (!text.trim()) {
      setError("Please enter news text.");
      return;
    }

    if (text.trim().length < 20) {
      setError("Please enter at least 20 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/api/analyze-text",
        {
          text: text.trim()
        },
        {
          headers: {
            "Content-Type": "application/json"
          },
          timeout: 60000
        }
      );

      setResult(response.data);

    } catch (err) {

      console.error("Text analysis error:", err);

      setError(
        err.response?.data?.error ||
        (err.code === "ECONNABORTED"
          ? "Request timed out. Please try again."
          : "Cannot connect to Flask backend. Make sure Flask is running on port 5000.")
      );

    } finally {

      setLoading(false);

    }
  };

  // Risk Color
  const getRiskColor = (score) => {

    if (score >= 50) return "text-red-400";

    if (score >= 20) return "text-yellow-400";

    return "text-green-400";
  };

  // Risk Bar Color
  const getBarColor = (score) => {

    if (score >= 50) return "bg-red-500";

    if (score >= 20) return "bg-yellow-400";

    return "bg-green-500";
  };

  const score = Math.min(
    100,
    Math.max(0, Number(result?.risk_score) || 0)
  );

  return (

    <div className="p-6 text-white">

      {/* PAGE TITLE */}

      <h1 className="text-4xl font-bold">
        Text Detection
      </h1>

      <p className="mt-4 text-gray-400">
        Analyze news articles using Natural Language Processing.
      </p>

      {/* INPUT SECTION */}

      <div className="mt-10 rounded-xl border border-gray-700 bg-slate-900 p-10">

        <label className="text-xl font-semibold">
          Enter News Text
        </label>

        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
            setResult(null);
          }}
          placeholder="Paste your news article or message here..."
          className="mt-5 w-full rounded-lg border border-gray-600 bg-slate-800 p-5 text-white outline-none focus:border-purple-500"
          rows={8}
        />

        <p className="mt-2 text-sm text-gray-400">
          Characters: {text.length}
        </p>

        {/* ANALYZE BUTTON */}

        <button
          onClick={analyzeText}
          disabled={loading || !text.trim()}
          className="mt-7 rounded-xl bg-purple-600 px-10 py-5 text-xl hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze Text"}
        </button>

        {/* LOADING */}

        {loading && (

          <p className="mt-5 text-purple-400">
            Please wait. Analyzing your news text...
          </p>

        )}

        {/* ERROR */}

        {error && (

          <p className="mt-5 text-red-400">
            {error}
          </p>

        )}

        {/* RESULTS */}

        {result && (

          <div className="mt-8 rounded-xl border border-gray-700 bg-slate-800 p-6">

            <h2 className="text-2xl font-bold">
              Text Analysis Result
            </h2>

            {/* RISK ASSESSMENT */}

            <div className="mt-6 rounded-xl border border-gray-700 bg-slate-900 p-6">

              <h3 className="text-xl font-bold">
                Fake News Risk Assessment
              </h3>

              <div className="mt-5 flex items-center justify-between">

                <span className="text-gray-400">
                  Risk Score
                </span>

                <span className={`text-4xl font-bold ${getRiskColor(score)}`}>
                  {score}/100
                </span>

              </div>

              {/* PROGRESS BAR */}

              <div className="mt-5 h-4 w-full rounded-full bg-gray-700">

                <div
                  className={`h-4 rounded-full ${getBarColor(score)}`}
                  style={{
                    width: `${score}%`
                  }}
                />

              </div>

              {/* RISK LEVEL */}

              <p className={`mt-4 text-xl font-bold ${getRiskColor(score)}`}>
                {result.risk || result.risk_level || "Unknown"}
              </p>

              {/* REASONS */}

              <h4 className="mt-6 font-bold">
                Risk Reasons:
              </h4>

              <ul className="mt-3 list-disc pl-6 text-gray-300">

                {(Array.isArray(result.reasons)
                  ? result.reasons
                  : Array.isArray(result.risk_reasons)
                  ? result.risk_reasons
                  : []
                ).map((reason, index) => (

                  <li key={index} className="mb-2">
                    {reason}
                  </li>

                ))}

              </ul>

            </div>

            {/* ANALYSIS INFORMATION */}

            <h3 className="mt-7 text-xl font-bold">
              Analysis Information
            </h3>

            <p className="mt-4 text-gray-300">
              Review Status:{" "}
              <strong>
                {result.review_status || "Needs review"}
              </strong>
            </p>

            {result.indicators && (

              <div className="mt-5">

                <h4 className="font-bold">
                  Analysis Indicators:
                </h4>

                <ul className="mt-3 list-disc pl-6">

                  {result.indicators.map((item, index) => (

                    <li key={index} className="mb-2">
                      {item}
                    </li>

                  ))}

                </ul>

              </div>

            )}

            {/* MESSAGE */}

            <p className="mt-6 text-sm text-gray-400">
              {result.message || "Text analysis completed."}
            </p>

          </div>

        )}

      </div>

    </div>

  );
}

export default TextDetection;

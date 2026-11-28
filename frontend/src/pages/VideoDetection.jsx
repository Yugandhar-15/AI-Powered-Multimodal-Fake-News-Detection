
import { useState } from "react";
import axios from "axios";

function VideoDetection() {
  const [video, setVideo] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Select video
  const handleVideoChange = (e) => {
    const selectedVideo = e.target.files?.[0];

    setVideo(null);
    setResult(null);
    setError("");

    if (!selectedVideo) return;

    const allowedTypes = [
      "video/mp4",
      "video/quicktime",
      "video/x-msvideo",
      "video/x-matroska"
    ];

    const allowedExtensions = [".mp4", ".avi", ".mov", ".mkv"];

    const validExtension = allowedExtensions.some(
      ext => selectedVideo.name.toLowerCase().endsWith(ext)
    );

    if (!allowedTypes.includes(selectedVideo.type) && !validExtension) {
      setError("Please select a valid MP4, AVI, MOV or MKV video.");
      return;
    }

    setVideo(selectedVideo);
  };

  // Analyze video
  const analyzeVideo = async () => {
    if (!video) {
      setError("Please select a video first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("video", video);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/analyze-video",
        formData,
        {
          timeout: 180000
        }
      );

      const data = response.data;

      if (
        typeof data.risk_score !== "number" ||
        !Number.isFinite(data.risk_score)
      ) {
        throw new Error(
          "Risk score is missing from Flask response. Check app.py."
        );
      }

      const score = Math.max(0, Math.min(100, data.risk_score));

      let riskLevel = data.risk_level;

      if (!riskLevel) {
        if (score >= 50) {
          riskLevel = "High Risk";
        } else if (score >= 20) {
          riskLevel = "Medium Risk";
        } else {
          riskLevel = "Low Risk";
        }
      }

      setResult({
        ...data,
        risk_score: score,
        risk_level: riskLevel,
        risk_reasons: Array.isArray(data.risk_reasons)
          ? data.risk_reasons
          : [],
        indicators: Array.isArray(data.indicators)
          ? data.indicators
          : []
      });

    } catch (err) {
      console.error("Video analysis error:", err);

      setError(
        err.response?.data?.error ||
        err.message ||
        "Backend connection failed. Check Flask."
      );

    } finally {
      setLoading(false);
    }
  };

  // Risk colors
  const getRiskColor = (score) => {
    if (score >= 50) return "text-red-400";
    if (score >= 20) return "text-yellow-400";
    return "text-green-400";
  };

  const getBarColor = (score) => {
    if (score >= 50) return "bg-red-500";
    if (score >= 20) return "bg-yellow-400";
    return "bg-green-500";
  };

  const getRiskIcon = (score) => {
    if (score >= 50) return "⚠️";
    if (score >= 20) return "⚡";
    return "✓";
  };

  return (
    <div className="min-h-screen p-6 text-white">

      {/* PAGE TITLE */}

      <h1 className="text-4xl font-bold">
        Video Fake News Detection
      </h1>

      <p className="mt-4 text-gray-400">
        Upload a video to analyze its technical properties
        and possible manipulation indicators.
      </p>

      <div className="mt-8 rounded-xl border border-gray-700 bg-slate-900 p-6 md:p-8">

        {/* UPLOAD */}

        <h2 className="text-2xl font-bold">
          Upload Video
        </h2>

        <input
          type="file"
          accept=".mp4,.avi,.mov,.mkv,video/mp4,video/quicktime,video/x-msvideo"
          onChange={handleVideoChange}
          className="mt-5 block w-full rounded-lg border border-gray-600 bg-slate-800 p-4 text-white"
        />

        {video && (
          <div className="mt-5 rounded-lg bg-slate-800 p-4">

            <p className="break-all text-green-400">
              Selected Video: {video.name}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              File Size: {(video.size / 1024).toFixed(2)} KB
            </p>

          </div>
        )}

        {/* BUTTON */}

        <button
          onClick={analyzeVideo}
          disabled={loading || !video}
          className="mt-7 rounded-xl bg-purple-600 px-8 py-4 text-lg font-bold hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analyzing Video..." : "Analyze Video"}
        </button>

        {/* LOADING */}

        {loading && (
          <div className="mt-6 rounded-lg bg-slate-800 p-5">

            <p className="animate-pulse text-purple-400">
              Analyzing video...
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Extracting video frames and checking technical properties.
              Please wait.
            </p>

          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="mt-6 rounded-lg border border-red-500 bg-red-950 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* RESULT */}

        {result && (
          <div className="mt-8 rounded-xl border border-gray-700 bg-slate-800 p-6">

            <h2 className="text-3xl font-bold">
              Video Analysis Result
            </h2>

            {/* RISK SCORE */}

            <div className="mt-7 rounded-xl border border-gray-700 bg-slate-900 p-6">

              <h3 className="text-xl font-bold">
                Video Fake-Risk Assessment
              </h3>

              <div className="mt-6 flex items-center justify-between gap-3">

                <span className="text-lg text-gray-400">
                  Risk Score
                </span>

                <span className={`text-4xl font-bold ${getRiskColor(result.risk_score)}`}>
                  {result.risk_score}/100
                </span>

              </div>

              {/* PROGRESS BAR */}

              <div className="mt-5 h-4 w-full overflow-hidden rounded-full bg-gray-700">

                <div
                  className={`h-4 rounded-full transition-all duration-700 ${getBarColor(result.risk_score)}`}
                  style={{
                    width: `${result.risk_score}%`
                  }}
                />

              </div>

              {/* RISK LEVEL */}

              <p className={`mt-5 text-2xl font-bold ${getRiskColor(result.risk_score)}`}>
                {getRiskIcon(result.risk_score)} {result.risk_level}
              </p>

              {/* RISK REASONS */}

              <h4 className="mt-7 text-lg font-bold">
                Risk Reasons
              </h4>

              {result.risk_reasons.length > 0 ? (
                <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-300">

                  {result.risk_reasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}

                </ul>
              ) : (
                <p className="mt-3 text-gray-400">
                  No risk reasons returned.
                </p>
              )}

            </div>

            {/* VIDEO INFORMATION */}

            <div className="mt-8">

              <h3 className="text-2xl font-bold">
                Video Information
              </h3>

              <div className="mt-5 space-y-3 break-all text-gray-300">

                <p>
                  <strong>Filename:</strong> {result.filename}
                </p>

                <p>
                  <strong>Format:</strong> {result.format}
                </p>

                <p>
                  <strong>Resolution:</strong>{" "}
                  {result.width} × {result.height}
                </p>

                <p>
                  <strong>FPS:</strong> {result.fps}
                </p>

                <p>
                  <strong>Duration:</strong> {result.duration} seconds
                </p>

                <p>
                  <strong>Total Frames:</strong> {result.total_frames}
                </p>

                <p>
                  <strong>Extracted Frames:</strong> {result.extracted_frames}
                </p>

                <p>
                  <strong>Failed Frames:</strong> {result.failed_frames}
                </p>

                <p>
                  <strong>File Size:</strong> {result.file_size_kb} KB
                </p>

                <p>
                  <strong>Review Status:</strong> {result.review_status}
                </p>

              </div>

            </div>

            {/* ANALYSIS INDICATORS */}

            <div className="mt-8">

              <h3 className="text-xl font-bold">
                Analysis Details
              </h3>

              {result.indicators.length > 0 ? (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">

                  {result.indicators.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}

                </ul>
              ) : (
                <p className="mt-3 text-gray-400">
                  No additional indicators.
                </p>
              )}

            </div>

            {/* FINAL MESSAGE */}

            <div className="mt-8 rounded-lg border border-gray-700 bg-slate-900 p-5">

              <h3 className="text-lg font-bold">
                Final Analysis
              </h3>

              <p className="mt-3 text-gray-300">
                {result.message}
              </p>

              <p className="mt-4 text-xs text-gray-500">
                This is a technical screening score, not a verified
                probability that the video is fake. Actual deepfake
                detection requires a trained video-forensics model.
              </p>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default VideoDetection;

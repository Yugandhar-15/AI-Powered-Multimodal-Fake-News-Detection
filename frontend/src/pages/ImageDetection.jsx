
import { useState, useEffect } from "react";
import axios from "axios";

function ImageDetection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Handle image selection
  const handleImageChange = (e) => {
    const selectedImage = e.target.files?.[0];

    setResult(null);
    setError("");

    if (!selectedImage) {
      setImage(null);
      setPreview("");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(selectedImage.type)) {
      setImage(null);
      setPreview("");
      setError("Please select a JPG, JPEG or PNG image.");
      return;
    }

    if (selectedImage.size > 10 * 1024 * 1024) {
      setImage(null);
      setPreview("");
      setError("Image size must be less than 10 MB.");
      return;
    }

    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  // Analyze image using Flask backend
  const analyzeImage = async () => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/api/analyze-image",
        formData,
        {
          timeout: 120000
        }
      );

      const data = response.data;

      // Validate backend response
      if (
        !data ||
        typeof data.risk_score !== "number" ||
        !Number.isFinite(data.risk_score)
      ) {
        throw new Error(
          "Invalid response from backend. Please check your Flask API."
        );
      }

      const score = Math.min(100, Math.max(0, data.risk_score));

      // Calculate risk level if backend does not provide it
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
          : [],
        metadata: data.metadata || {}
      });

    } catch (err) {
      console.error("Image analysis error:", err);

      setError(
        err.response?.data?.error ||
        err.message ||
        "Cannot connect to Flask backend. Check whether Flask is running on port 5000."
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
        Image Detection
      </h1>

      <p className="mt-4 text-gray-400">
        Analyze images and inspect possible AI generation
        and manipulation indicators.
      </p>

      <div className="mt-10 rounded-xl border border-gray-700 bg-slate-900 p-6 md:p-10">

        {/* UPLOAD SECTION */}

        <h2 className="text-2xl font-bold">
          Upload Image
        </h2>

        <input
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          onChange={handleImageChange}
          className="mt-5 block w-full rounded-lg border border-gray-600 bg-slate-800 p-5 text-white"
        />

        {/* IMAGE PREVIEW */}

        {image && (
          <div className="mt-6 rounded-xl border border-gray-700 bg-slate-800 p-5">

            <h3 className="font-bold text-lg">
              Selected Image
            </h3>

            <p className="mt-2 break-all text-gray-400">
              {image.name}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Size: {(image.size / 1024).toFixed(2)} KB
            </p>

            {preview && (
              <img
                src={preview}
                alt="Selected image preview"
                className="mt-5 max-h-80 max-w-full rounded-lg border border-gray-600 object-contain"
              />
            )}

          </div>
        )}

        {/* ANALYZE BUTTON */}

        <button
          onClick={analyzeImage}
          disabled={loading || !image}
          className="mt-7 rounded-xl bg-purple-600 px-8 py-4 font-bold text-lg hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analyzing Image..." : "Analyze Image"}
        </button>

        {/* LOADING */}

        {loading && (
          <div className="mt-6 rounded-lg bg-slate-800 p-5">

            <p className="animate-pulse text-purple-400">
              Analyzing image...
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Examining image properties and manipulation indicators.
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

        {/* RESULTS */}

        {result && (
          <div className="mt-10 rounded-xl border border-gray-700 bg-slate-800 p-5 md:p-8">

            <h2 className="text-3xl font-bold">
              Image Analysis Result
            </h2>

            {/* RISK ASSESSMENT */}

            <div className="mt-7 rounded-xl border border-gray-700 bg-slate-900 p-6">

              <h3 className="text-xl font-bold">
                Image Fake-Risk Assessment
              </h3>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                <span className="text-gray-400 text-lg">
                  Risk Score
                </span>

                <span className={`text-4xl font-bold ${getRiskColor(result.risk_score)}`}>
                  {result.risk_score}/100
                </span>

              </div>

              {/* PROGRESS BAR */}

              <div className="mt-5 h-4 w-full overflow-hidden rounded-full bg-gray-700">

                <div
                  className={`h-full rounded-full transition-all duration-700 ${getBarColor(result.risk_score)}`}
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
                  No risk reasons were returned by the backend.
                </p>
              )}

            </div>

            {/* IMAGE INFORMATION */}

            <div className="mt-8">

              <h3 className="text-2xl font-bold">
                Image Information
              </h3>

              <div className="mt-5 space-y-3 break-all text-gray-300">

                <p>
                  <strong>Filename:</strong> {result.filename || image.name}
                </p>

                <p>
                  <strong>Format:</strong> {result.format || image.type}
                </p>

                <p>
                  <strong>Dimensions:</strong>{" "}
                  {result.width || "Unknown"} × {result.height || "Unknown"}
                </p>

                <p>
                  <strong>File Size:</strong>{" "}
                  {result.file_size_kb ?? (image.size / 1024).toFixed(2)} KB
                </p>

                <p>
                  <strong>Review Status:</strong>{" "}
                  {result.review_status || "Analysis completed"}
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
                  No additional indicators returned.
                </p>
              )}

            </div>

            {/* METADATA */}

            <div className="mt-8">

              <h3 className="text-xl font-bold">
                Image Metadata
              </h3>

              {Object.keys(result.metadata).length > 0 ? (

                <ul className="mt-4 list-disc space-y-2 break-all pl-6 text-gray-300">

                  {Object.entries(result.metadata).map(([key, value]) => (
                    <li key={key}>
                      <strong>{key}:</strong> {String(value)}
                    </li>
                  ))}

                </ul>

              ) : (

                <p className="mt-3 text-gray-400">
                  No EXIF metadata available.
                </p>

              )}

            </div>

            {/* FINAL MESSAGE */}

            <div className="mt-8 rounded-lg border border-gray-700 bg-slate-900 p-5">

              <h3 className="font-bold text-lg">
                Final Analysis
              </h3>

              <p className="mt-3 text-gray-300">
                {result.message ||
                  "Image analysis completed. Review the indicators and risk assessment above."}
              </p>

              <p className="mt-4 text-xs text-gray-500">
                This result is an automated risk assessment, not
                definitive proof that an image is genuine or fake.
              </p>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default ImageDetection;

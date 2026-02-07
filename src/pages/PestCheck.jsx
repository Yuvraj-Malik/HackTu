import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  Upload,
  X,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  Loader2,
} from "lucide-react";

const PestCheck = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // 1. Handle File Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null); // Reset previous results
    }
  };

  // 2. The "Bridge" to your AI Team Member
  const analyzeImage = async () => {
    if (!image) return;

    setLoading(true);

    // --- INTEGRATION ZONE FOR AI MEMBER ---
    // Instructions:
    // 1. Create FormData
    // const formData = new FormData();
    // formData.append('file', image);

    // 2. Send to their API (Uncomment when ready)
    // const response = await fetch('http://localhost:5000/predict', { method: 'POST', body: formData });
    // const data = await response.json();

    // --- MOCK RESPONSE (For your Frontend Demo) ---
    setTimeout(() => {
      setLoading(false);
      setResult({
        disease: "Yellow Rust / पीला रतुआ",
        confidence: "92%",
        solution: "Spray Propiconazole (Tilt) - 1ml/liter water.",
        type: "danger", // or 'warning' or 'success'
      });
    }, 2500); // 2.5s fake delay to look like "AI is thinking"
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center gap-4 bg-gray-800">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 hover:bg-gray-700 rounded-full"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-bold">Pest Doctor (AI)</h1>
      </div>

      <div className="flex-1 p-4 flex flex-col items-center justify-center">
        {/* Viewfinder / Preview Area */}
        <div className="w-full max-w-md aspect-[4/5] bg-gray-800 rounded-2xl border-2 border-dashed border-gray-600 flex flex-col items-center justify-center relative overflow-hidden mb-6">
          {preview ? (
            <img
              src={preview}
              alt="Upload"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-6 text-gray-400">
              <Camera size={64} className="mx-auto mb-4 opacity-50" />
              <p>Take a photo of the affected leaf</p>
            </div>
          )}

          {/* Loading Overlay */}
          {loading && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm z-10">
              <Loader2
                size={48}
                className="text-kisan-green animate-spin mb-4"
              />
              <p className="font-bold animate-pulse">Scanning crop...</p>
            </div>
          )}
        </div>

        {/* Controls (Only show if no result yet) */}
        {!result && (
          <div className="w-full max-w-md space-y-4">
            {/* Hidden File Input */}
            <input
              type="file"
              accept="image/*"
              id="cameraInput"
              capture="environment" // Opens Back Camera on Mobile
              className="hidden"
              onChange={handleImageChange}
            />

            {!preview ? (
              <label
                htmlFor="cameraInput"
                className="w-full bg-kisan-green py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
              >
                <Camera /> Take Photo / फोटो लें
              </label>
            ) : (
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setPreview(null);
                    setImage(null);
                  }}
                  className="flex-1 bg-gray-700 py-4 rounded-xl font-bold text-gray-300"
                >
                  Retake
                </button>
                <button
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex-1 bg-kisan-green py-4 rounded-xl font-bold shadow-lg shadow-green-900/50 flex items-center justify-center gap-2"
                >
                  Check Disease <CheckCircle size={20} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Result Card (Pop-up) */}
        {result && (
          <div className="w-full max-w-md bg-white text-gray-900 rounded-2xl p-6 animate-fade-in shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-red-600 flex items-center gap-2">
                <AlertTriangle /> {result.disease}
              </h2>
              <button
                onClick={() => setResult(null)}
                className="p-1 bg-gray-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="bg-red-50 p-4 rounded-xl mb-6 border border-red-100">
              <p className="text-sm font-bold text-gray-500 uppercase mb-1">
                Recommended Solution
              </p>
              <p className="text-lg font-medium">{result.solution}</p>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
              <span>
                AI Confidence:{" "}
                <b className="text-green-600">{result.confidence}</b>
              </span>
              <button className="text-blue-600 font-bold">
                Find Shop Near Me &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PestCheck;

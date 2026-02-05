import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Sprout,
  Ruler,
  CheckCircle,
  ArrowRight,
  User,
} from "lucide-react";

const Setup = () => {
  const navigate = useNavigate();

  // State to hold user choices
  const [formData, setFormData] = useState({
    district: "Patiala", // Default to Problem Statement location
    landSize: "",
    soilType: "",
  });

  // Voice Prompt on Load
  useEffect(() => {
    const msg = new SpeechSynthesisUtterance();
    msg.text =
      "Please set up your farm profile. Select your district and soil type.";
    // msg.lang = 'hi-IN'; // Uncomment for Hindi demo
    window.speechSynthesis.speak(msg);
  }, []);

  const handleSave = () => {
    if (!formData.landSize || !formData.soilType) {
      alert("Please select all options / कृपया सभी विकल्प चुनें");
      return;
    }
    // Save to browser memory (Simulating a Backend)
    localStorage.setItem("userProfile", JSON.stringify(formData));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* --- LEFT PANEL (Visual Context) --- */}
      {/* Hidden on mobile (hidden), visible on laptop (md:flex) */}
      <div className="hidden md:flex w-1/3 bg-kisan-green text-white flex-col justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {/* Decorative Pattern */}
          <Sprout size={400} className="-ml-20 -mt-20" />
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-6">
            Let's Personalize your Experience
          </h2>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            We need your farm details to give accurate fertilizer and water
            advice.
            <br />
            <br />
            हम आपकी फसल के लिए सही सलाह देने के लिए ये जानकारी ले रहे हैं।
          </p>

          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm">
            <User size={32} />
            <div>
              <p className="font-bold">Privacy Protected</p>
              <p className="text-sm opacity-80">
                Your data stays on your device.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- RIGHT PANEL (The Form) --- */}
      <div className="flex-1 p-6 md:p-12 flex flex-col justify-center overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Profile Setup / प्रोफाइल सेटअप
          </h1>
          <p className="text-gray-500 mb-8">Step 1 of 1</p>

          <div className="space-y-8">
            {/* 1. District Selection */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 font-bold text-gray-700 text-lg">
                <MapPin className="text-kisan-green" /> District / जिला
              </label>
              <select
                value={formData.district}
                onChange={(e) =>
                  setFormData({ ...formData, district: e.target.value })
                }
                className="w-full p-4 text-lg border-2 border-gray-200 rounded-xl focus:border-kisan-green focus:ring-2 focus:ring-green-100 outline-none transition bg-white"
              >
                <option value="Patiala">Patiala (पिटियाला)</option>
                <option value="Ludhiana">Ludhiana (लुधियाना)</option>
                <option value="Bathinda">Bathinda (बठिंडा)</option>
                <option value="Amritsar">Amritsar (अमृतसर)</option>
                <option value="Jalandhar">Jalandhar (जालंधर)</option>
              </select>
            </div>

            {/* 2. Land Size (Cards) */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 font-bold text-gray-700 text-lg">
                <Ruler className="text-kisan-green" /> Land Size / जमीन का आकार
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Small (<2 Acre)", "Medium (2-5)", "Large (>5)"].map(
                  (size) => (
                    <button
                      key={size}
                      onClick={() =>
                        setFormData({ ...formData, landSize: size })
                      }
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all
                      ${
                        formData.landSize === size
                          ? "border-kisan-green bg-green-50 text-kisan-green shadow-md scale-105"
                          : "border-gray-200 hover:border-green-300 text-gray-600"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                        {formData.landSize === size ? (
                          <CheckCircle size={20} />
                        ) : (
                          <div className="w-4 h-4 border-2 rounded-full border-gray-300" />
                        )}
                      </div>
                      <span className="font-semibold">{size}</span>
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* 3. Soil Type (Cards) */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 font-bold text-gray-700 text-lg">
                <Sprout className="text-kisan-green" /> Soil Type / मिट्टी
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: "Clay", label: "Clay (Heavy)", color: "bg-amber-800" },
                  { id: "Loamy", label: "Loamy (Mix)", color: "bg-amber-600" },
                  {
                    id: "Sandy",
                    label: "Sandy (Light)",
                    color: "bg-yellow-600",
                  },
                ].map((soil) => (
                  <button
                    key={soil.id}
                    onClick={() =>
                      setFormData({ ...formData, soilType: soil.id })
                    }
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-all
                      ${
                        formData.soilType === soil.id
                          ? "border-kisan-green bg-green-50 shadow-md scale-105"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full ${soil.color} opacity-80 border-4 border-white shadow-sm`}
                    ></div>
                    <span
                      className={`font-semibold ${formData.soilType === soil.id ? "text-kisan-green" : "text-gray-600"}`}
                    >
                      {soil.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              onClick={handleSave}
              className="w-full bg-kisan-green hover:bg-green-800 text-white text-xl font-bold p-5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-8 cursor-pointer"
            >
              Save & Continue <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setup;

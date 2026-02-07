import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Droplets,
  Thermometer,
  AlertTriangle,
  CheckCircle,
  Volume2,
  Save,
} from "lucide-react";

const AdvisoryResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const crop = location.state?.crop || "Wheat"; // Default if accessed directly

  // The "Wizard of Oz" Logic (Hardcoded scenarios for the demo)
  const getAdvice = (cropName) => {
    if (cropName === "Rice") {
      return {
        sowing: {
          text: "Nursery Preparation",
          sub: "June 15 - June 30",
          color: "bg-blue-50 border-blue-200",
        },
        fertilizer: {
          text: "Apply Zinc Sulphate",
          sub: "10kg/acre during puddling",
          color: "bg-yellow-50 border-yellow-200",
        },
        water: {
          text: "Maintain 5cm Water",
          sub: "Critical for first 2 weeks",
          color: "bg-cyan-50 border-cyan-200",
        },
        alert: { msg: "Monitor for Stem Borer pest.", type: "warning" },
      };
    }
    // Default to Wheat (Rabi Season)
    return {
      sowing: {
        text: "Ideal Sowing Window",
        sub: "Nov 1 - Nov 15",
        color: "bg-green-50 border-green-200",
      },
      fertilizer: {
        text: "DAP Requirement",
        sub: "55kg per acre at sowing",
        color: "bg-amber-50 border-amber-200",
      },
      water: {
        text: "First Irrigation (CRI)",
        sub: "21 days after sowing",
        color: "bg-blue-50 border-blue-200",
      },
      alert: { msg: "Yellow Rust risk is high in Patiala.", type: "danger" },
    };
  };

  const advice = getAdvice(crop);

  const speakAdvice = () => {
    const text = `For ${crop}, ${advice.sowing.text} is ${advice.sowing.sub}. ${advice.alert.msg}`;
    const msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(msg);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Bar */}
      <div className="bg-kisan-green text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-10">
        <button
          onClick={() => navigate("/advisory/new")}
          className="p-2 hover:bg-white/20 rounded-full"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-xl font-bold">Your Farm Plan</h1>
        <button
          onClick={speakAdvice}
          className="p-2 bg-white/20 rounded-full hover:bg-white/30"
        >
          <Volume2 />
        </button>
      </div>

      <div className="flex-1 p-4 max-w-2xl mx-auto w-full overflow-y-auto">
        {/* Crop Header */}
        <div className="text-center mb-8 mt-4">
          <div className="inline-block p-4 bg-green-100 rounded-full mb-2">
            <CheckCircle size={48} className="text-kisan-green" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            Advisory for {crop}
          </h2>
          <p className="text-gray-500">Generated for Patiala District</p>
        </div>

        {/* Timeline Cards */}
        <div className="space-y-4 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-200">
          {/* Card 1: Sowing */}
          <TimelineCard
            icon={<CheckCircle size={20} className="text-green-600" />}
            title="Sowing / बुवाई"
            main={advice.sowing.text}
            sub={advice.sowing.sub}
            color={advice.sowing.color}
          />

          {/* Card 2: Fertilizer */}
          <TimelineCard
            icon={<Thermometer size={20} className="text-amber-600" />}
            title="Fertilizer / खाद"
            main={advice.fertilizer.text}
            sub={advice.fertilizer.sub}
            color={advice.fertilizer.color}
          />

          {/* Card 3: Water */}
          <TimelineCard
            icon={<Droplets size={20} className="text-blue-600" />}
            title="Irrigation / सिंचाई"
            main={advice.water.text}
            sub={advice.water.sub}
            color={advice.water.color}
          />
        </div>

        {/* Alert Box */}
        <div
          className={`mt-8 p-4 rounded-xl border-l-4 flex gap-4 ${advice.alert.type === "danger" ? "bg-red-50 border-red-500 text-red-700" : "bg-yellow-50 border-yellow-500 text-yellow-700"}`}
        >
          <AlertTriangle className="shrink-0" />
          <div>
            <p className="font-bold">Important Alert</p>
            <p>{advice.alert.msg}</p>
          </div>
        </div>

        {/* Save Button */}
        <button className="w-full mt-8 bg-gray-800 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2">
          <Save size={20} /> Save Offline PDF
        </button>
      </div>
    </div>
  );
};

// Helper Component for Timeline
const TimelineCard = ({ icon, title, main, sub, color }) => (
  <div className="relative pl-14 py-2">
    <div className="absolute left-3 top-4 bg-white p-1 z-10">{icon}</div>
    <div className={`p-4 rounded-xl border ${color} shadow-sm`}>
      <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1">
        {title}
      </p>
      <p className="font-bold text-lg text-gray-800">{main}</p>
      <p className="text-gray-600">{sub}</p>
    </div>
  </div>
);

export default AdvisoryResult;

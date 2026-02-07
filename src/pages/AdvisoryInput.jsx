import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout, Calendar, ArrowRight, ArrowLeft } from "lucide-react";

const AdvisoryInput = () => {
  const navigate = useNavigate();
  const [selectedCrop, setSelectedCrop] = useState("");

  // Hardcoded crops for the demo (Punjab Context)
  const crops = [
    {
      id: "Wheat",
      name: "Wheat",
      hindi: "गेहूँ",
      color: "bg-amber-100 border-amber-300",
    },
    {
      id: "Rice",
      name: "Rice",
      hindi: "धान",
      color: "bg-green-100 border-green-300",
    },
    {
      id: "Cotton",
      name: "Cotton",
      hindi: "कपास",
      color: "bg-purple-100 border-purple-300",
    },
    {
      id: "Maize",
      name: "Maize",
      hindi: "मक्का",
      color: "bg-yellow-100 border-yellow-300",
    },
  ];

  const handleSubmit = () => {
    if (!selectedCrop) {
      alert("Please select a crop / कृपया फसल चुनें");
      return;
    }
    // Pass data to the Result Page
    navigate("/advisory/result", { state: { crop: selectedCrop } });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">
          New Advisory / नई सलाह
        </h1>
      </div>

      <div className="flex-1 p-6 max-w-3xl mx-auto w-full flex flex-col justify-center">
        {/* Question 1: Crop Selection */}
        <div className="mb-8 animate-fade-in">
          <label className="flex items-center gap-2 text-xl font-bold text-gray-700 mb-6">
            <Sprout className="text-kisan-green" />
            What are you sowing? / आप क्या बो रहे हैं?
          </label>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {crops.map((crop) => (
              <button
                key={crop.id}
                onClick={() => setSelectedCrop(crop.id)}
                className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all h-40 justify-center
                  ${
                    selectedCrop === crop.id
                      ? `${crop.color} shadow-lg scale-105 ring-2 ring-offset-2 ring-green-500`
                      : "bg-white border-gray-200 hover:border-green-200 hover:shadow-md"
                  }`}
              >
                {/* Placeholder for Crop Icon - Using Sprout for all, but colors differ */}
                <div className={`p-3 rounded-full bg-white shadow-sm`}>
                  <Sprout size={32} className="text-gray-700" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg text-gray-800">{crop.name}</p>
                  <p className="text-sm text-gray-500">{crop.hindi}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Question 2: Date Selection */}
        <div className="mb-8 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <label className="flex items-center gap-2 text-lg font-bold text-gray-700 mb-4">
            <Calendar className="text-kisan-green" />
            Sowing Date / बुवाई की तारीख
          </label>
          <input
            type="date"
            defaultValue={new Date().toISOString().split("T")[0]}
            className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-kisan-green"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-kisan-green hover:bg-green-800 text-white text-xl font-bold p-5 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-3"
        >
          Get Advice / सलाह प्राप्त करें <ArrowRight />
        </button>
      </div>
    </div>
  );
};

export default AdvisoryInput;

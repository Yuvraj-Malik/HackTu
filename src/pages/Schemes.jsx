import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ScrollText,
  ExternalLink,
  ShieldCheck,
  Tractor,
} from "lucide-react";

const Schemes = () => {
  const navigate = useNavigate();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // --- INTEGRATION ZONE FOR BACKEND TEAM ---
    // Endpoint Goal: GET /api/schemes
    // const fetchSchemes = async () => {
    //   try {
    //     const res = await fetch('YOUR_BACKEND_URL_HERE/api/schemes');
    //     const data = await res.json();
    //     setSchemes(data);
    //   } catch (err) {
    //     console.error("Failed to load schemes");
    //   }
    // };

    // --- MOCK DATA (What the Frontend Expects) ---
    // Tell backend: "Please send data in exactly this format"
    setTimeout(() => {
      setSchemes([
        {
          id: 1,
          title: "Sub-Mission on Agricultural Mechanization (SMAM)",
          provider: "Central Govt",
          benefit: "50-80% Subsidy on Happy Seeder",
          description:
            "Get financial help to buy machinery for stubble management instead of burning it.",
          link: "https://agrimachinery.nic.in/",
          icon: "tractor", // frontend maps this string to an icon
          active: true,
        },
        {
          id: 2,
          title: "Pradhan Mantri Fasal Bima Yojana",
          provider: "Ministry of Agriculture",
          benefit: "Insurance against Crop Loss",
          description:
            "Protection against unseasonal rains, pests, and natural calamities.",
          link: "https://pmfby.gov.in/",
          icon: "shield",
          active: true,
        },
        {
          id: 3,
          title: "Soil Health Card Scheme",
          provider: "Punjab Dept of Agriculture",
          benefit: "Free Soil Testing",
          description:
            "Get your soil tested every 2 years to know exact fertilizer dosage.",
          link: "#",
          icon: "doc",
          active: true,
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  // Helper to pick icons based on data
  const getIcon = (type) => {
    if (type === "tractor")
      return <Tractor size={28} className="text-blue-600" />;
    if (type === "shield")
      return <ShieldCheck size={28} className="text-green-600" />;
    return <ScrollText size={28} className="text-amber-600" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-10">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">
          Govt Schemes / सरकारी योजनाएं
        </h1>
      </div>

      <div className="flex-1 p-4 max-w-3xl mx-auto w-full">
        {loading ? (
          <div className="space-y-4">
            {/* Skeleton Loading State */}
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 bg-gray-200 rounded-xl animate-pulse"
              ></div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {schemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-start gap-4 mb-3">
                  <div className="p-3 bg-gray-50 rounded-full group-hover:bg-blue-50 transition-colors">
                    {getIcon(scheme.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wide">
                      {scheme.provider}
                    </span>
                    <h3 className="text-lg font-bold text-gray-800 mt-1 leading-tight">
                      {scheme.title}
                    </h3>
                  </div>
                </div>

                <div className="pl-[4.5rem]">
                  <p className="font-bold text-green-700 mb-1">
                    ✅ {scheme.benefit}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {scheme.description}
                  </p>

                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline"
                  >
                    Apply / More Info <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schemes;

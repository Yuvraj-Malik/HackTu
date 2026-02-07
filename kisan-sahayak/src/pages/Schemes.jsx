import React, { useState, useEffect } from "react";
import {
  ScrollText,
  ExternalLink,
  ShieldCheck,
  Tractor,
  Banknote,
  FileText
} from "lucide-react";

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // --- MOCK DATA (With Real Links) ---
    setTimeout(() => {
      setSchemes([
        {
          id: 1,
          title: "Sub-Mission on Agricultural Mechanization (SMAM)",
          provider: "Central Govt",
          benefit: "50-80% Subsidy on Happy Seeder",
          description: "Get financial help to buy machinery for stubble management instead of burning it.",
          link: "https://agrimachinery.nic.in/",
          icon: "tractor", 
          active: true,
        },
        {
          id: 2,
          title: "Pradhan Mantri Fasal Bima Yojana",
          provider: "Ministry of Agriculture",
          benefit: "Insurance against Crop Loss",
          description: "Protection against unseasonal rains, pests, and natural calamities.",
          link: "https://pmfby.gov.in/",
          icon: "shield",
          active: true,
        },
        {
          id: 3,
          title: "Soil Health Card Scheme",
          provider: "Punjab Dept of Agriculture",
          benefit: "Free Soil Testing",
          description: "Get your soil tested every 2 years to know exact fertilizer dosage.",
          link: "https://www.soilhealth.dac.gov.in/",
          icon: "doc",
          active: true,
        },
        {
          id: 4,
          title: "PM Kisan Samman Nidhi",
          provider: "Central Govt",
          benefit: "₹6,000 per year direct transfer",
          description: "Direct income support to farmer families to help with input costs.",
          link: "https://pmkisan.gov.in/",
          icon: "money",
          active: true,
        }
      ]);
      setLoading(false);
    }, 800);
  }, []);

  // Helper to pick icons
  const getIcon = (type) => {
    switch (type) {
      case "tractor": return <Tractor size={24} className="text-blue-600" />;
      case "shield": return <ShieldCheck size={24} className="text-purple-600" />;
      case "doc": return <FileText size={24} className="text-orange-600" />;
      case "money": return <Banknote size={24} className="text-green-600" />;
      default: return <ScrollText size={24} className="text-gray-600" />;
    }
  };

  const getColor = (type) => {
    switch (type) {
        case "tractor": return "bg-blue-50 text-blue-700";
        case "shield": return "bg-purple-50 text-purple-700";
        case "doc": return "bg-orange-50 text-orange-700";
        case "money": return "bg-green-50 text-green-700";
        default: return "bg-gray-50 text-gray-700";
    }
  }

  return (
    <div className="max-w-5xl mx-auto animate-fade-in pb-10">
      
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <FileText className="text-blue-600" /> Government Schemes
        </h2>
        <p className="text-gray-500 text-sm mt-1">Latest subsidies and benefits for farmers.</p>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {loading ? (
          // Skeleton Loader
          [1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse"></div>
          ))
        ) : (
          schemes.map((scheme) => (
            <div key={scheme.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row md:items-start gap-6 group">
              
              {/* Icon Box */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${getColor(scheme.icon)} group-hover:scale-105 transition-transform`}>
                {getIcon(scheme.icon)}
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase rounded-md tracking-wider">
                    {scheme.provider}
                  </span>
                  {scheme.active && (
                    <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                      ● Active
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-1 leading-tight">{scheme.title}</h3>
                
                <p className="font-bold text-green-700 text-sm mb-2 flex items-center gap-1">
                   {scheme.benefit}
                </p>
                
                <p className="text-sm text-gray-500 leading-relaxed mb-4 max-w-2xl">
                  {scheme.description}
                </p>

                {/* Apply Button */}
                <a 
                  href={scheme.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-50 hover:border-gray-300 hover:text-blue-600 transition-all"
                >
                  View Details & Apply <ExternalLink size={16} />
                </a>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Schemes;
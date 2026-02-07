import React, { useState } from 'react';
import { 
  Phone, Video, MessageCircle, Star, User
} from 'lucide-react';

// 🟢 TEAM MEMBERS
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Yuvraj Malik",
    role: "AI & Agri-Tech Specialist",
    qualification: "Lead Developer",
    status: "Online",
    rating: 5.0,
    reviews: 120,
    lang: "English, Hindi",
    tags: ["AI", "Tech Support"],
    whatsapp: import.meta.env.VITE_MEMBER_1_PHONE || "919876543210"
  },
  {
    id: 2,
    name: "Nitya Gupta",
    role: "Plant Pathologist",
    qualification: "Pest Control Expert",
    status: "Online",
    rating: 4.9,
    reviews: 95,
    lang: "Hindi, English",
    tags: ["Pest", "Disease"],
    whatsapp: import.meta.env.VITE_MEMBER_2_PHONE || "919876543210"
  },
  {
    id: 3,
    name: "Ishita Sachdeva",
    role: "Soil Health Scientist",
    qualification: "Senior Agronomist",
    status: "Busy",
    rating: 4.8,
    reviews: 88,
    lang: "Punjabi, Hindi",
    tags: ["Soil", "Fertilizer"],
    whatsapp: import.meta.env.VITE_MEMBER_3_PHONE || "919876543210"
  },
  {
    id: 4,
    name: "Abhinav Gupta",
    role: "Crop Advisory Expert",
    qualification: "M.Sc Agriculture",
    status: "Online",
    rating: 4.7,
    reviews: 110,
    lang: "Hindi, English",
    tags: ["Wheat", "Rice"],
    whatsapp: import.meta.env.VITE_MEMBER_4_PHONE || "919876543210"
  },
  {
    id: 5,
    name: "Raghav Mittal",
    role: "Market Analyst",
    qualification: "Supply Chain Expert",
    status: "Online",
    rating: 4.9,
    reviews: 75,
    lang: "English, Punjabi",
    tags: ["Mandi", "Prices"],
    whatsapp: import.meta.env.VITE_MEMBER_5_PHONE || "919876543210"
  },
  {
    id: 6,
    name: "Kisan Call Center",
    role: "Govt Helpline (Toll Free)",
    qualification: "24/7 Support",
    status: "Online",
    rating: 4.5,
    reviews: 5000,
    lang: "All Languages",
    tags: ["General", "Schemes"],
    whatsapp: "18001801551"
  }
];

// 🎨 🟢 NEW: Define diverse, professional gradients to break the monotony
const GRADIENTS = [
  "from-blue-500 to-indigo-600",   // 1. Blue
  "from-orange-400 to-red-500",    // 2. Orange/Red
  "from-purple-500 to-pink-500",   // 3. Purple/Pink
  "from-teal-400 to-cyan-600",     // 4. Teal
  "from-amber-500 to-yellow-600",  // 5. Amber/Yellow
  "from-gray-600 to-gray-800",     // 6. Neutral Gray
];

const TalkToExpert = () => {
  const [filter, setFilter] = useState('All');
  const [connecting, setConnecting] = useState(null);

  // Filter Logic
  const filteredExperts = filter === 'All' 
    ? TEAM_MEMBERS 
    : TEAM_MEMBERS.filter(exp => 
        exp.tags.some(tag => tag.includes(filter)) || 
        exp.role.includes(filter)
      );

  // Simulation of "Connecting"
  const handleConnect = (expert, type) => {
    if (type === 'WhatsApp') {
      window.open(`https://wa.me/${expert.whatsapp}?text=Namaste ${expert.name}, I need help with my farm.`, "_blank");
      return;
    }
    
    setConnecting({ name: expert.name, type: type });
    setTimeout(() => {
      setConnecting(null);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Kisan Sampark <span className="text-green-600">(Expert Connect)</span></h1>
          <p className="text-gray-500 mt-2">Directly connect with our scientific team and agricultural officers.</p>
        </div>
        
        {/* Search & Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'Soil', 'Pest', 'Mandi', 'Tech Support'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                filter === cat 
                  ? 'bg-green-600 text-white shadow-lg shadow-green-200' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Experts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExperts.map((expert, index) => {
          // 🟢 Get a distinct color gradient based on index
          const gradientClass = GRADIENTS[index % GRADIENTS.length];

          return (
            <div key={expert.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
              
              {/* Status Badge */}
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                expert.status === 'Online' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-orange-100 text-orange-700'
              }`}>
                <div className={`w-2 h-2 rounded-full ${expert.status === 'Online' ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`}></div>
                {expert.status}
              </div>

              {/* Profile Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  {/* 🟢 UPDATED: Uses dynamic gradientClass */}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${gradientClass} text-white flex items-center justify-center text-2xl font-bold shadow-md border-2 border-white group-hover:scale-105 transition-transform`}>
                    {expert.name.charAt(0).toUpperCase()}
                  </div>

                  {expert.status === 'Online' && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div>
                  <h3 className="font-bold text-gray-900 text-lg leading-tight">{expert.name}</h3>
                  <p className="text-xs text-green-600 font-bold uppercase tracking-wide mt-0.5">{expert.qualification}</p>
                  
                  <div className="flex items-center gap-1 mt-1 bg-yellow-50 w-fit px-2 py-0.5 rounded-md border border-yellow-100">
                    <Star size={10} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-gray-700">{expert.rating}</span>
                  </div>
                </div>
              </div>

              {/* Role & Languages */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                   <User size={16} className="text-gray-400"/>
                   <span className="font-medium">{expert.role}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                   <MessageCircle size={16} className="text-gray-400"/>
                   <span>Speaks: {expert.lang}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-4">
                <button 
                  onClick={() => handleConnect(expert, "Call")}
                  className="flex flex-col items-center justify-center p-2 rounded-xl bg-gray-50 text-gray-600 hover:bg-green-600 hover:text-white transition-all group/btn"
                >
                  <Phone size={20} className="mb-1 group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold">Call</span>
                </button>
                
                <button 
                  onClick={() => handleConnect(expert, "Video")}
                  className="flex flex-col items-center justify-center p-2 rounded-xl bg-gray-50 text-gray-600 hover:bg-blue-600 hover:text-white transition-all group/btn"
                >
                  <Video size={20} className="mb-1 group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold">Video</span>
                </button>

                <button 
                  onClick={() => handleConnect(expert, "WhatsApp")}
                  className="flex flex-col items-center justify-center p-2 rounded-xl bg-green-50 text-green-700 hover:bg-green-500 hover:text-white transition-all group/btn"
                >
                  <MessageCircle size={20} className="mb-1 group-hover/btn:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold">Chat</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Connecting Modal Overlay */}
      {connecting && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center max-w-sm w-full animate-bounce-in relative overflow-hidden">
            
            {/* Dynamic Background based on connection type */}
            <div className={`absolute inset-0 opacity-50 -z-10 ${connecting.type === 'Video' ? 'bg-blue-50' : 'bg-green-50'}`}></div>
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${connecting.type === 'Video' ? 'from-blue-400 to-indigo-600' : 'from-green-400 to-emerald-600'}`}></div>

            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 relative shadow-lg">
               <div className={`absolute inset-0 rounded-full border-4 animate-ping ${connecting.type === 'Video' ? 'border-blue-100' : 'border-green-100'}`}></div>
               {connecting.type === 'Video' ? (
                 <Video size={32} className="text-blue-600" />
               ) : (
                 <Phone size={32} className="text-green-600" />
               )}
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-1">Connecting...</h3>
            <p className="text-gray-500 mb-6">Requesting {connecting.type} with <br/><span className="font-bold text-gray-800">{connecting.name}</span></p>
            
            <button 
              onClick={() => setConnecting(null)}
              className="px-6 py-2 bg-red-50 text-red-600 font-bold rounded-full text-sm hover:bg-red-100 transition-colors"
            >
              Cancel Request
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default TalkToExpert;
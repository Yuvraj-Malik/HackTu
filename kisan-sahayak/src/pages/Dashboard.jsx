import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Bug, Store, FileText, MapPin, CloudRain, Wind } from 'lucide-react';

const Dashboard = ({ lang }) => {
  const navigate = useNavigate();
  const isHindi = lang === 'hi';
  
  // Read Data from Local Storage
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('userProfile')) || { 
      name: "Farmer", 
      landSize: "0", 
      soil: "Not Set", 
      crops: [] 
    };
  });

  return (
    <div className="animate-fade-in">
      
      {/* 1. Weather Banner */}
      <div className="bg-[#2563EB] rounded-2xl p-6 md:p-8 text-white shadow-lg shadow-blue-500/20 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-100 text-sm font-medium mb-2">
              <CloudRain size={16} /> Weather Alert
            </div>
            <h2 className="text-4xl font-bold mb-2">24°C <span className="text-xl font-normal opacity-80">/ Clear</span></h2>
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              Good conditions for spraying.
            </div>
          </div>
          <Wind size={64} className="text-white opacity-80 hidden md:block" />
        </div>
      </div>

      {/* 2. Farm Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Land Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full">
              <MapPin className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase font-bold">Total Land</p>
              <p className="text-xl font-bold text-gray-800">{user.landSize} Acres</p>
              <p className="text-xs text-gray-400 font-medium mt-1">
                {user.soil || 'Soil Type Not Set'}
              </p>
            </div>
          </div>

          {/* Crops Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <Sprout className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase font-bold">Active Crops</p>
              <p className="text-lg font-bold text-gray-800 truncate max-w-[200px]">
                {user.crops && user.crops.length > 0 ? user.crops.join(", ") : "No Crops Selected"}
              </p>
            </div>
          </div>
      </div>

      {/* 3. Quick Services Grid */}
      <h3 className="text-gray-800 font-bold mb-4">Quick Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div onClick={() => navigate('/advisory/new')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md cursor-pointer text-center group">
          <div className="bg-green-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <Sprout className="text-green-600" size={28} />
          </div>
          <h3 className="font-bold text-gray-800">{isHindi ? 'फसल सलाह' : 'Advisory'}</h3>
        </div>

        <div onClick={() => navigate('/pest-check')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md cursor-pointer text-center group">
          <div className="bg-red-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <Bug className="text-red-600" size={28} />
          </div>
          <h3 className="font-bold text-gray-800">{isHindi ? 'कीट जांच' : 'Pest Check'}</h3>
        </div>

        <div onClick={() => navigate('/mandi')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md cursor-pointer text-center group">
          <div className="bg-yellow-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <Store className="text-yellow-600" size={28} />
          </div>
          <h3 className="font-bold text-gray-800">{isHindi ? 'मंडी भाव' : 'Mandi Rates'}</h3>
        </div>

        <div onClick={() => navigate('/schemes')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md cursor-pointer text-center group">
          <div className="bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <FileText className="text-blue-600" size={28} />
          </div>
          <h3 className="font-bold text-gray-800">{isHindi ? 'योजनाएं' : 'Schemes'}</h3>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
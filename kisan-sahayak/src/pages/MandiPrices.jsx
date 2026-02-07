import React, { useState, useEffect } from 'react';
import { Store, Search, TrendingUp, TrendingDown, Calendar, MapPin, RefreshCw, Clock } from 'lucide-react';

// 🟢 MOCK DATA
const MOCK_API_DATA = [
  { id: 1, crop: "Wheat (Sharbati)", mandi: "Khanna Mandi", price: 2450, change: 15, type: "up" },
  { id: 2, crop: "Wheat (Desi)", mandi: "Rajpura", price: 2380, change: -10, type: "down" },
  { id: 3, crop: "Paddy (Basmati 1121)", mandi: "Patiala Main", price: 3800, change: 0, type: "neutral" },
  { id: 4, crop: "Paddy (PR-126)", mandi: "Sirhind", price: 2100, change: 25, type: "up" },
  { id: 5, crop: "Cotton (Narma)", mandi: "Bathinda", price: 6850, change: -50, type: "down" },
  { id: 6, crop: "Cotton (Desi)", mandi: "Mansa", price: 6500, change: 40, type: "up" },
  { id: 7, crop: "Maize (Makka)", mandi: "Hoshiarpur", price: 1950, change: 10, type: "up" },
  { id: 8, crop: "Mustard (Sarson)", mandi: "Moga", price: 5450, change: 80, type: "up" },
  { id: 9, crop: "Potato (Pukhraj)", mandi: "Jalandhar", price: 850, change: -20, type: "down" },
  { id: 10, crop: "Onion (Nasik)", mandi: "Ludhiana Veg", price: 2200, change: 100, type: "up" },
  { id: 11, crop: "Sugarcane", mandi: "Morinda", price: 380, change: 0, type: "neutral" },
  { id: 12, crop: "Barley (Jau)", mandi: "Sangrur", price: 1750, change: -5, type: "down" },
];

const MandiPrices = () => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // 🟢 LIVE CLOCK STATE
  const [currentTime, setCurrentTime] = useState(new Date());

  // 1. Setup Live Clock (Updates every second)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup timer when user leaves page
    return () => clearInterval(timer);
  }, []);

  // 2. Simulate API Fetch
  useEffect(() => {
    setTimeout(() => {
      setPrices(MOCK_API_DATA);
      setLoading(false);
    }, 1200);
  }, []);

  // Format Date & Time nicely
  const formattedDate = currentTime.toLocaleDateString('en-IN', { 
    day: 'numeric', month: 'short', year: 'numeric' 
  });
  
  const formattedTime = currentTime.toLocaleTimeString('en-IN', { 
    hour: '2-digit', minute: '2-digit', second: '2-digit' 
  });

  const filteredData = prices.filter(item => 
    item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.mandi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-10">
      
      {/* --- HEADER SECTION --- */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Store className="text-yellow-600" /> e-Mandi Rates
          </h2>
          
          {/* 🟢 LIVE CLOCK DISPLAY */}
          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
              <MapPin size={14} className="text-red-500"/> Punjab Zone
            </span>
            <span className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md font-mono font-bold border border-green-100">
              <Clock size={14}/> {formattedTime}
            </span>
            <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
              <Calendar size={14}/> {formattedDate}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search crop or mandi..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none transition-all"
          />
          <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* --- DATA GRID --- */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white h-40 rounded-2xl p-5 border border-gray-100 animate-pulse">
              <div className="flex justify-between mb-4">
                <div className="h-6 w-32 bg-gray-200 rounded"></div>
                <div className="h-6 w-16 bg-gray-200 rounded"></div>
              </div>
              <div className="h-8 w-24 bg-gray-200 rounded mt-6"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 group-hover:text-yellow-700 transition-colors">{item.crop}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <MapPin size={12} /> {item.mandi}
                    </p>
                  </div>
                  
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                    item.type === 'up' ? 'bg-green-100 text-green-700' : 
                    item.type === 'down' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {item.type === 'up' && <TrendingUp size={14} />}
                    {item.type === 'down' && <TrendingDown size={14} />}
                    {item.change !== 0 ? `₹${Math.abs(item.change)}` : 'Stable'}
                  </div>
                </div>

                <div className="border-t border-gray-50 my-3"></div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Avg Price</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ₹{item.price.toLocaleString()}
                      <span className="text-sm font-medium text-gray-400 ml-1">/Qtl</span>
                    </p>
                  </div>
                  <button className="p-2 hover:bg-yellow-50 rounded-full text-yellow-600 transition-colors" title="Refresh">
                    <RefreshCw size={18} />
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
              <Store size={48} className="mx-auto mb-3 opacity-20" />
              <p>No rates found for "{searchTerm}"</p>
              <button onClick={() => setSearchTerm('')} className="text-yellow-600 font-bold text-sm mt-2 hover:underline">Clear Search</button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default MandiPrices;
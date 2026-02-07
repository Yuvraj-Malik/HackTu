import React, { useState } from 'react';
import { Store, Search, TrendingUp, TrendingDown, Filter } from 'lucide-react';

const MANDI_DATA = [
  { id: 1, crop: "Wheat (Kanau)", mandi: "Rajpura Mandi", price: "2,275", change: "+12", status: "up" },
  { id: 2, crop: "Paddy (Dhan)", mandi: "Patiala Main", price: "2,183", change: "0", status: "neutral" },
  { id: 3, crop: "Maize (Makka)", mandi: "Khanna Mandi", price: "1,950", change: "-25", status: "down" },
  { id: 4, crop: "Cotton (Narma)", mandi: "Bathinda", price: "6,800", change: "+50", status: "up" },
  { id: 5, crop: "Potato (Aloo)", mandi: "Jalandhar", price: "850", change: "-10", status: "down" },
  { id: 6, crop: "Mustard (Sarson)", mandi: "Moga", price: "5,450", change: "+35", status: "up" },
];

const MandiPrices = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = MANDI_DATA.filter(item => 
    item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.mandi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Store className="text-yellow-600" /> Live Mandi Prices
          </h2>
          <p className="text-gray-500 text-sm mt-1">Real-time rates from Punjab's major markets.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder="Search crop or mandi..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* Prices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredData.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
            
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{item.crop}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Store size={12} /> {item.mandi}
                </p>
              </div>
              <div className={`px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                item.status === 'up' ? 'bg-green-100 text-green-700' : 
                item.status === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {item.status === 'up' && <TrendingUp size={14} />}
                {item.status === 'down' && <TrendingDown size={14} />}
                {item.status === 'up' ? '+' : ''}{item.change} ₹
              </div>
            </div>

            <div className="flex items-end justify-between border-t border-gray-50 pt-3">
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold">Current Rate</p>
                <p className="text-2xl font-bold text-gray-900">₹{item.price}<span className="text-sm font-normal text-gray-400">/Qtl</span></p>
              </div>
              <button className="text-sm font-bold text-yellow-600 hover:underline">
                History &rarr;
              </button>
            </div>

          </div>
        ))}
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-10 text-gray-400">
          <p>No crops found matching "{searchTerm}"</p>
        </div>
      )}

    </div>
  );
};

export default MandiPrices;
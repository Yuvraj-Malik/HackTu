import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Calendar, ArrowRight } from 'lucide-react';

const AdvisoryInput = () => {
  const navigate = useNavigate();
  const [sowingDate, setSowingDate] = useState('2026-02-07');
  const [selectedCrop, setSelectedCrop] = useState('Wheat');

  const CROPS = [
    { name: 'Wheat', label: 'Wheat', sub: 'गेहूँ' },
    { name: 'Rice', label: 'Rice', sub: 'धान' },
    { name: 'Cotton', label: 'Cotton', sub: 'कपास' },
    { name: 'Maize', label: 'Maize', sub: 'मक्का' },
  ];

  const handleGetAdvice = () => {
    // Pass data to result page
    navigate('/advisory/result', { state: { crop: selectedCrop, date: sowingDate } });
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      
      {/* 🟢 CLEANED HEADER: Removed Back Button & Extra Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Sprout className="text-green-600" /> Crop Advisory
      </h2>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        
        {/* Question 1 */}
        <div className="mb-8 text-center">
          <label className="text-lg font-bold text-gray-700 flex items-center justify-center gap-2 mb-6">
            <Sprout size={20} className="text-green-600" />
            What are you sowing? / आप क्या बो रहे हैं?
          </label>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CROPS.map((crop) => (
              <button
                key={crop.name}
                onClick={() => setSelectedCrop(crop.name)}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  selectedCrop === crop.name 
                    ? 'border-green-600 bg-green-50 text-green-700' 
                    : 'border-gray-200 hover:border-green-200 text-gray-600'
                }`}
              >
                <Sprout size={24} />
                <div>
                  <div className="font-bold">{crop.label}</div>
                  <div className="text-xs opacity-70">{crop.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Question 2 */}
        <div className="mb-8">
          <label className="text-sm font-bold text-gray-700 flex items-center gap-2 mb-2">
            <Calendar size={18} className="text-green-600" />
            Sowing Date / बुवाई की तारीख
          </label>
          <input 
            type="date" 
            value={sowingDate}
            onChange={(e) => setSowingDate(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        {/* Action Button */}
        <button 
          onClick={handleGetAdvice}
          className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-700/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
        >
          Get Advice / सलाह प्राप्त करें <ArrowRight size={20} />
        </button>

      </div>
    </div>
  );
};

export default AdvisoryInput;
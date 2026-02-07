import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Map, Check, Sprout } from 'lucide-react';

const CROP_OPTIONS = [
  { id: 'wheat', icon: '🌾', label: { en: 'Wheat', hi: 'गेहूं' } },
  { id: 'rice', icon: '🍚', label: { en: 'Rice', hi: 'चावल' } },
  { id: 'tomato', icon: '🍅', label: { en: 'Tomato', hi: 'टमाटर' } },
  { id: 'maize', icon: '🌽', label: { en: 'Maize', hi: 'मक्का' } },
  { id: 'potato', icon: '🥔', label: { en: 'Potato', hi: 'आलू' } },
  { id: 'cotton', icon: '🌿', label: { en: 'Cotton', hi: 'कपास' } },
  { id: 'other', icon: '❓', label: { en: 'Other', hi: 'अन्य' } }
];

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [landSize, setLandSize] = useState('');
  const [selectedCrops, setSelectedCrops] = useState([]);
  const [otherCropName, setOtherCropName] = useState('');

  const toggleCrop = (cropId) => {
    if (selectedCrops.includes(cropId)) {
      setSelectedCrops(selectedCrops.filter(id => id !== cropId));
      if (cropId === 'other') setOtherCropName('');
    } else {
      setSelectedCrops([...selectedCrops, cropId]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !landSize || selectedCrops.length === 0) {
      alert("Please fill all details and select at least one crop.");
      return;
    }

    // 1. Handle "Other" Logic (Split commas into array)
    let finalCrops = selectedCrops.filter(c => c !== 'other'); // Remove placeholder
    
    if (selectedCrops.includes('other')) {
      if (!otherCropName.trim()) {
        alert("Please specify your 'Other' crops.");
        return;
      }
      // Split by comma, trim whitespace, and add to list
      const extras = otherCropName.split(',').map(s => s.trim()).filter(s => s);
      finalCrops = [...finalCrops, ...extras];
    }

    // 2. Save Data
    const existingProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const updatedProfile = { 
      ...existingProfile, 
      name, 
      landSize, 
      crops: finalCrops, 
      isProfileComplete: true 
    };
    
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    navigate('/dashboard'); 
  };

  const lang = localStorage.getItem('appLang') || 'en';
  const isHindi = lang === 'hi';

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg animate-fade-in-up">
        
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="bg-green-100 p-2 rounded-full">
            <User className="text-green-600" size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">
            {isHindi ? "अपना प्रोफ़ाइल पूरा करें" : "Complete Your Profile"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isHindi ? "पूरा नाम" : "Full Name"}
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
              placeholder={isHindi ? "अपना नाम दर्ज करें" : "Enter your name"}
            />
          </div>

          {/* Land Size (Strict Number) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isHindi ? "ज़मीन का आकार (एकड़ में)" : "Land Size (in Acres)"}
            </label>
            <div className="relative">
              <input 
                type="number"
                min="0"
                step="0.1"
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                onKeyDown={(e) => {
                  // Block 'e', '-', '+', and other non-numeric keys
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="w-full p-3 pl-10 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="5"
              />
              <Map className="absolute left-3 top-3.5 text-gray-400" size={18} />
            </div>
          </div>

          {/* Crops Grid */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {isHindi ? "अपनी फसलें चुनें" : "Select Your Crops"}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {CROP_OPTIONS.map((crop) => {
                const isSelected = selectedCrops.includes(crop.id);
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => toggleCrop(crop.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all relative ${
                      isSelected 
                        ? 'border-green-500 bg-green-50 shadow-md transform scale-105' 
                        : 'border-gray-100 bg-white hover:border-green-200'
                    }`}
                  >
                    <span className="text-3xl mb-1">{crop.icon}</span>
                    <span className={`text-xs font-medium ${isSelected ? 'text-green-700' : 'text-gray-500'}`}>
                      {crop.label[lang] || crop.label.en}
                    </span>
                    {isSelected && (
                      <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5">
                        <Check size={10} className="text-white"/>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Other Crops Input (Multi-supported) */}
          {selectedCrops.includes('other') && (
            <div className="animate-fade-in">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isHindi ? "अन्य फसलें (अल्पविराम से अलग करें)" : "Other Crops (comma separated)"}
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={otherCropName}
                  onChange={(e) => setOtherCropName(e.target.value)}
                  className="w-full p-3 pl-10 bg-green-50 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  placeholder={isHindi ? "सरसों, गन्ना, हल्दी..." : "Mustard, Sugarcane, Turmeric..."}
                  autoFocus
                />
                <Sprout className="absolute left-3 top-3.5 text-green-600" size={18} />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all active:scale-95"
          >
            {isHindi ? "डैशबोर्ड पर जाएं" : "Go to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
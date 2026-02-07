import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Map, Check, Sprout, Mountain, Phone, Loader2, CheckCircle } from 'lucide-react';

const CROP_OPTIONS = [
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'maize', icon: '🌽', label: 'Maize' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
  { id: 'cotton', icon: '🌿', label: 'Cotton' },
  { id: 'other', icon: '❓', label: 'Other' }
];

const SOIL_OPTIONS = [
  { id: 'Clay', label: 'Clay (Chikni)' },
  { id: 'Sandy', label: 'Sandy (Retli)' },
  { id: 'Loamy', label: 'Loamy (Domat)' },
  { id: 'Saline', label: 'Saline (Kallar)' },
];

const ProfileSetup = () => {
  const navigate = useNavigate();
  
  // --- FORM STATE ---
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [landSize, setLandSize] = useState('');
  const [soil, setSoil] = useState('');
  const [selectedCrops, setSelectedCrops] = useState([]);
  const [otherCropName, setOtherCropName] = useState('');

  // --- OTP STATE ---
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);

  // 1. Send OTP Logic
  const handleSendOtp = () => {
    if (phone.length < 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    setLoadingOtp(true);
    // Simulate SMS Delay
    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(code);
      setOtpSent(true);
      setLoadingOtp(false);
      alert(`[Kisan Sahayak Mock SMS]\n\nYour OTP is: ${code}`);
    }, 1500);
  };

  // 2. Verify OTP Logic
  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      setIsPhoneVerified(true);
      setOtpSent(false); // Hide OTP field
    } else {
      alert("Incorrect OTP! Please try again.");
    }
  };

  // 3. Toggle Crop Selection
  const toggleCrop = (cropId) => {
    if (selectedCrops.includes(cropId)) {
      setSelectedCrops(selectedCrops.filter(id => id !== cropId));
      if (cropId === 'other') setOtherCropName('');
    } else {
      setSelectedCrops([...selectedCrops, cropId]);
    }
  };

  // 4. Final Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isPhoneVerified) {
      alert("Please verify your phone number first!");
      return;
    }

    if (!name || !landSize || !soil || selectedCrops.length === 0) {
      alert("Please fill all profile details.");
      return;
    }

    let finalCrops = selectedCrops.filter(c => c !== 'other');
    if (selectedCrops.includes('other')) {
      const extras = otherCropName.split(',').map(s => s.trim()).filter(s => s);
      finalCrops = [...finalCrops, ...extras];
    }

    const newProfile = { 
      name, 
      phone, 
      landSize,
      soil,
      crops: finalCrops, 
      isProfileComplete: true 
    };
    
    localStorage.setItem('userProfile', JSON.stringify(newProfile));
    
    // Force App Reload to apply Dashboard Layout
    window.location.href = '/dashboard'; 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4 py-10">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg animate-fade-in-up">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Create Profile</h1>
          <p className="text-gray-500">Join thousands of farmers today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 1. Name */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                placeholder="Enter your name"
              />
              <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
            </div>
          </div>

          {/* 2. Phone & OTP (The Critical Part) */}
          <div className={`p-4 rounded-xl border-2 transition-all ${isPhoneVerified ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100 shadow-sm'}`}>
            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
            
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-3.5 text-gray-400 font-bold">+91</span>
                <input 
                  type="number" 
                  value={phone}
                  disabled={isPhoneVerified || otpSent}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 pl-12 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none font-bold disabled:bg-gray-100"
                  placeholder="00000 00000"
                />
                {isPhoneVerified && <CheckCircle className="absolute right-3 top-3.5 text-green-600 animate-bounce-in" size={20} />}
              </div>
              
              {!isPhoneVerified && !otpSent && (
                <button 
                  type="button" 
                  onClick={handleSendOtp}
                  disabled={loadingOtp}
                  className="bg-black text-white px-4 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all flex items-center gap-2"
                >
                  {loadingOtp ? <Loader2 className="animate-spin" size={16}/> : "Verify"}
                </button>
              )}
            </div>

            {/* OTP Input (Conditional) */}
            {otpSent && !isPhoneVerified && (
              <div className="mt-4 animate-fade-in">
                <p className="text-xs text-gray-500 mb-2">Enter OTP sent to your phone</p>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="flex-1 p-3 text-center tracking-widest font-bold text-lg border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                    placeholder="XXXX"
                  />
                  <button 
                    type="button" 
                    onClick={handleVerifyOtp}
                    className="bg-green-600 text-white px-6 rounded-xl font-bold hover:bg-green-700 transition-all"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}
            
            {isPhoneVerified && <p className="text-xs text-green-600 font-bold mt-2 flex items-center gap-1"><Check size={12}/> Verified Successfully</p>}
          </div>

          {/* 3. Land & Soil */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Land (Acres)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={landSize}
                  onChange={(e) => setLandSize(e.target.value)}
                  className="w-full p-3 pl-9 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  placeholder="5"
                />
                <Map className="absolute left-3 top-3.5 text-gray-400" size={18} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Soil Type</label>
              <div className="relative">
                <select
                  value={soil}
                  onChange={(e) => setSoil(e.target.value)}
                  className="w-full p-3 pl-9 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
                >
                  <option value="" disabled>Select</option>
                  {SOIL_OPTIONS.map(s => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                <Mountain className="absolute left-3 top-3.5 text-gray-400" size={18} />
              </div>
            </div>
          </div>

          {/* 4. Crops Grid */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Select Crops</label>
            <div className="grid grid-cols-3 gap-3">
              {CROP_OPTIONS.map((crop) => {
                const isSelected = selectedCrops.includes(crop.id);
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => toggleCrop(crop.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all relative ${
                      isSelected ? 'border-green-500 bg-green-50 shadow-md transform scale-105' : 'border-gray-100 bg-white hover:border-green-200'
                    }`}
                  >
                    <span className="text-2xl mb-1">{crop.icon}</span>
                    <span className={`text-xs font-bold ${isSelected ? 'text-green-700' : 'text-gray-500'}`}>
                      {crop.label}
                    </span>
                    {isSelected && <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5"><Check size={10} className="text-white"/></div>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Other Crops Input */}
          {selectedCrops.includes('other') && (
            <div className="animate-fade-in">
              <label className="block text-sm font-medium text-gray-700 mb-1">Other Crops</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={otherCropName}
                  onChange={(e) => setOtherCropName(e.target.value)}
                  className="w-full p-3 pl-10 bg-green-50 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  placeholder="Mustard..."
                />
                <Sprout className="absolute left-3 top-3.5 text-green-600" size={18} />
              </div>
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={!isPhoneVerified}
            className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 ${
              isPhoneVerified 
                ? 'bg-green-700 hover:bg-green-800 text-white' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isPhoneVerified ? "Start Farming Dashboard 🚀" : "Verify Phone to Continue"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, Ruler, Sprout, Droplets, Tractor, 
  History, ArrowRight, CheckCircle, ChevronLeft 
} from 'lucide-react';

const Setup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // Controls the 3-step wizard

  // Complex State for Deep Profiling
  const [formData, setFormData] = useState({
    district: 'Patiala',
    landSize: '',
    soilType: '',
    irrigation: '', // New: Tube Well / Canal / Rain
    prevCrop: '',   // New: Paddy / Maize (Check for nitrogen)
    machinery: [],  // New: Happy Seeder, Rotavator (Check for subsidy)
  });

  const handleToggleMachine = (machine) => {
    if (formData.machinery.includes(machine)) {
      setFormData({ ...formData, machinery: formData.machinery.filter(m => m !== machine) });
    } else {
      setFormData({ ...formData, machinery: [...formData.machinery, machine] });
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      // Final Save
      localStorage.setItem('userProfile', JSON.stringify(formData));
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* --- HEADER (Progress Bar) --- */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-bold text-xl text-gray-800">Farm Setup</h1>
            <span className="text-sm font-bold text-kisan-green">Step {step}/3</span>
          </div>
          {/* Progress Line */}
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-kisan-green transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 max-w-xl mx-auto w-full pb-24">
        
        {/* --- STEP 1: BASICS --- */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-700">📍 Location & Size</h2>
            
            {/* District */}
            <div className="space-y-2">
              <label className="font-semibold text-gray-600">Select District</label>
              <select 
                value={formData.district}
                onChange={(e) => setFormData({...formData, district: e.target.value})}
                className="w-full p-4 border border-gray-300 rounded-xl bg-white text-lg font-bold outline-none focus:border-kisan-green focus:ring-2 focus:ring-green-100"
              >
                <option value="Patiala">Patiala</option>
                <option value="Ludhiana">Ludhiana</option>
                <option value="Bathinda">Bathinda</option>
                <option value="Amritsar">Amritsar</option>
              </select>
            </div>

            {/* Land Size */}
            <div className="space-y-2">
              <label className="font-semibold text-gray-600">Total Land Area (Acres)</label>
              <div className="grid grid-cols-3 gap-3">
                {['< 2', '2 - 5', '> 5'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFormData({...formData, landSize: size})}
                    className={`p-4 rounded-xl border-2 font-bold transition-all
                      ${formData.landSize === size 
                        ? 'border-kisan-green bg-green-50 text-kisan-green' 
                        : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    {size} <span className="text-xs font-normal block">Acres</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- STEP 2: WATER & SOIL (Scientific) --- */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-700">💧 Water & Soil</h2>
            
            {/* Irrigation Source */}
            <div className="space-y-3">
              <label className="font-semibold text-gray-600">Main Water Source</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'Tube Well', icon: '⚡' },
                  { id: 'Canal', icon: '🌊' },
                  { id: 'Rain Fed', icon: '🌧️' }
                ].map((src) => (
                  <button
                    key={src.id}
                    onClick={() => setFormData({...formData, irrigation: src.id})}
                    className={`p-4 rounded-xl border-2 text-left transition-all
                      ${formData.irrigation === src.id 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 bg-white text-gray-600'}`}
                  >
                    <span className="text-2xl mr-2">{src.icon}</span>
                    <span className="font-bold">{src.id}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Soil Type */}
            <div className="space-y-3">
              <label className="font-semibold text-gray-600">Soil Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['Clay', 'Loam', 'Sandy'].map((soil) => (
                  <button
                    key={soil}
                    onClick={() => setFormData({...formData, soilType: soil})}
                    className={`p-3 rounded-xl border-2 font-bold transition-all text-sm
                      ${formData.soilType === soil 
                        ? 'border-amber-600 bg-amber-50 text-amber-800' 
                        : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    {soil}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- STEP 3: HISTORY & ASSETS (The "Punjab" Context) --- */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-700">🚜 Farm History</h2>
            
            {/* Previous Crop (Crucial for Stubble logic) */}
            <div className="space-y-3">
              <label className="font-semibold text-gray-600">Previous Harvest (Last Season)</label>
              <div className="flex gap-4">
                {['Paddy (Rice)', 'Maize', 'Cotton'].map((crop) => (
                  <button
                    key={crop}
                    onClick={() => setFormData({...formData, prevCrop: crop})}
                    className={`flex-1 p-4 rounded-xl border-2 font-bold transition-all
                      ${formData.prevCrop === crop 
                        ? 'border-kisan-green bg-green-50 text-kisan-green' 
                        : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    {crop}
                  </button>
                ))}
              </div>
            </div>

            {/* Machinery (Checkboxes) */}
            <div className="space-y-3">
              <label className="font-semibold text-gray-600">Machinery You Own</label>
              <div className="space-y-2">
                {['Tractor', 'Happy Seeder', 'Rotavator'].map((machine) => (
                  <button
                    key={machine}
                    onClick={() => handleToggleMachine(machine)}
                    className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all
                      ${formData.machinery.includes(machine)
                        ? 'border-kisan-green bg-green-50 text-kisan-green' 
                        : 'border-gray-200 bg-white text-gray-500'}`}
                  >
                    <span className="font-bold">{machine}</span>
                    {formData.machinery.includes(machine) && <CheckCircle size={20} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* --- FOOTER ACTIONS --- */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 flex gap-4 z-20">
        {step > 1 && (
          <button 
            onClick={handleBack}
            className="px-6 py-4 rounded-xl font-bold text-gray-500 hover:bg-gray-100"
          >
            <ChevronLeft />
          </button>
        )}
        
        <button 
          onClick={handleNext}
          className="flex-1 bg-kisan-green hover:bg-green-800 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          {step === 3 ? "Complete Setup" : "Next Step"} <ArrowRight />
        </button>
      </div>

    </div>
  );
};

export default Setup;
import React, { useState } from 'react';
import { Upload, Camera, Bug, Loader2, CheckCircle, AlertTriangle, X } from 'lucide-react';

const PestCheck = () => {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  // 1. Handle File Selection
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setResult(null); // Reset previous results
    }
  };

  // 2. The Analysis Logic (Mock)
  const analyzePest = () => {
    if (!image) return;
    
    setAnalyzing(true);
    
    // --- MOCK AI DELAY ---
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        name: "Yellow Rust (Pila Ratua)",
        severity: "High",
        treatment: "Spray Propiconazole (Tilt) - 1ml/liter water immediately.",
        confidence: "92%"
      });
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Bug className="text-red-600" /> Pest Doctor (AI)
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* === LEFT: Upload Section === */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          
          {/* Image Preview Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl h-80 flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden group hover:border-green-400 transition-colors">
            {image ? (
              <img src={image} alt="Upload" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-gray-400 pointer-events-none">
                <Camera size={48} className="mx-auto mb-2 opacity-50" />
                <p className="font-medium">Click or Upload Photo</p>
                <p className="text-xs mt-1">Supports JPG, PNG</p>
              </div>
            )}
            
            {/* Hidden Input */}
            <input 
              type="file" 
              accept="image/*"
              onChange={handleImageUpload} 
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />

            {/* Remove Button (if image exists) */}
            {image && !analyzing && (
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  setImage(null);
                  setResult(null);
                }}
                className="absolute top-2 right-2 bg-white/80 p-1 rounded-full text-gray-600 hover:text-red-600 hover:bg-white transition-all shadow-sm"
              >
                <X size={20} />
              </button>
            )}

            {/* Loading Overlay */}
            {analyzing && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                <Loader2 size={40} className="text-green-600 animate-spin mb-3" />
                <p className="font-bold text-green-700 animate-pulse">Scanning crop...</p>
              </div>
            )}
          </div>
          
          {/* Action Button */}
          <button 
            onClick={analyzePest}
            disabled={!image || analyzing}
            className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all shadow-lg shadow-green-600/20"
          >
            {analyzing ? "Analyzing..." : "Check for Disease"} 
            {!analyzing && <Bug size={20} />}
          </button>
        </div>

        {/* === RIGHT: Result Section === */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">Diagnosis Report</h3>
          
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 min-h-[200px]">
               <div className="bg-gray-50 p-4 rounded-full mb-3">
                 <Bug size={32} className="opacity-30"/>
               </div>
               <p className="text-sm">Upload a photo to see results</p>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in-up">
              
              {/* 1. Disease Name */}
              <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-start gap-3">
                <AlertTriangle className="text-red-600 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Detected Pest / Disease</p>
                  <p className="text-xl font-bold text-gray-800 leading-tight mt-1">{result.name}</p>
                </div>
              </div>

              {/* 2. Severity Meter */}
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs font-bold text-orange-600 uppercase">Severity Level</p>
                  <span className="text-xs font-bold bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">{result.severity}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-orange-500 h-2.5 rounded-full transition-all duration-1000" 
                    style={{ width: result.severity === 'High' ? '85%' : '40%' }}
                  ></div>
                </div>
                <p className="text-right text-[10px] text-gray-400 mt-1">AI Confidence: {result.confidence}</p>
              </div>

              {/* 3. Solution */}
              <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="text-green-600" size={18} />
                  <p className="font-bold text-green-700 text-sm uppercase">Recommended Action</p>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed font-medium">
                  {result.treatment}
                </p>
              </div>

              {/* 4. Find Shop Button (Optional) */}
              <button className="w-full py-3 border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-gray-50 hover:text-green-600 transition-colors text-sm">
                Find Shops Near Me &rarr;
              </button>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default PestCheck;
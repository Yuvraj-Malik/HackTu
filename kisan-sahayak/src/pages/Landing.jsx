import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, ArrowRight, Languages } from 'lucide-react';

const Landing = ({ onLanguageSelect }) => {
  const navigate = useNavigate();

  // Clear old data for a fresh demo start
  useEffect(() => {
    localStorage.removeItem('userProfile'); 
  }, []);

  const handleStart = (lang) => {
    onLanguageSelect(lang);
    localStorage.setItem('appLang', lang);
    navigate('/setup'); // 🟢 GO DIRECTLY TO MASTER SETUP
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-emerald-800 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md text-center animate-fade-in-up">
        
        <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <Sprout size={48} className="text-green-600" />
        </div>
        
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Kisan Sahayak</h1>
        <p className="text-gray-500 mb-8 font-medium">Select your language / अपनी भाषा चुनें</p>
        
        <div className="space-y-4">
          <button 
            onClick={() => handleStart('en')}
            className="w-full bg-white border-2 border-green-100 hover:border-green-500 hover:bg-green-50 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-between px-6 transition-all group"
          >
            <span className="flex items-center gap-3"><Languages size={20}/> English</span>
            <ArrowRight className="text-gray-300 group-hover:text-green-600" />
          </button>

          <button 
            onClick={() => handleStart('hi')}
            className="w-full bg-white border-2 border-green-100 hover:border-green-500 hover:bg-green-50 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-between px-6 transition-all group"
          >
            <span className="flex items-center gap-3"><span className="text-xl">🇮🇳</span> हिंदी (Hindi)</span>
            <ArrowRight className="text-gray-300 group-hover:text-green-600" />
          </button>
          
           <button 
            onClick={() => handleStart('pb')}
            className="w-full bg-white border-2 border-green-100 hover:border-green-500 hover:bg-green-50 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-between px-6 transition-all group"
          >
            <span className="flex items-center gap-3"><span className="text-xl">🚜</span> ਪੰਜਾਬੀ (Punjabi)</span>
            <ArrowRight className="text-gray-300 group-hover:text-green-600" />
          </button>
        </div>
        
        <p className="mt-8 text-xs text-gray-400">AI Powered Agriculture Assistant</p>
      </div>
    </div>
  );
};

export default Landing;
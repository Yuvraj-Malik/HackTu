import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, CheckCircle, Loader2, ShieldCheck } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('lang'); // 'lang' -> 'phone'
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);

  // --- DIRECT LOGIN (No OTP) ---
  const handleLogin = async (e) => {
    e.preventDefault();
    
    // 1. Validation
    if (mobile.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);

    // 2. Simulate API Call (Fast delay for realism)
    setTimeout(() => {
      setLoading(false);
      
      // 3. Save to LocalStorage (so other pages know the user)
      const userProfile = { phone: mobile, isLoggedIn: true };
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
      
      // 4. Navigate to Profile Setup
      navigate('/setup');
    }, 800);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-gray-900 overflow-hidden font-sans">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-950 to-black z-0"></div>
      <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      {/* GLASS CARD */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-white animate-fade-in ring-1 ring-white/10">
        
        {/* LOGO */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-tr from-green-500 to-emerald-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-900/50 transform hover:rotate-3 transition-transform">
            <span className="text-3xl filter drop-shadow-md">🚜</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Kisan Sahayak</h1>
          <p className="text-green-200 text-xs font-medium tracking-wide uppercase mt-1">Govt of Punjab Initiative</p>
        </div>

        {/* --- STEP 1: LANGUAGE --- */}
        {step === 'lang' && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-center text-base font-medium mb-4 opacity-80">Select Language / भाषा चुनें</p>
            
            {/* HINDI */}
            <button 
              onClick={() => { localStorage.setItem('appLang', 'hi'); setStep('phone'); }}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 p-4 rounded-xl flex items-center justify-between shadow-lg transform transition active:scale-[0.98] border border-white/10 group cursor-pointer"
            >
              <div className="text-left flex flex-col justify-center">
                <span className="block text-xl font-bold leading-tight">Hindi / हिंदी</span>
              </div>
              <CheckCircle className="text-green-200 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
            </button>

            {/* ENGLISH */}
            <button 
              onClick={() => { localStorage.setItem('appLang', 'en'); setStep('phone'); }}
              className="w-full bg-white/5 hover:bg-white/10 p-4 rounded-xl text-left font-bold border border-white/10 text-gray-200 transition-colors flex justify-between items-center cursor-pointer active:scale-[0.98]"
            >
              <span className="text-lg">English</span>
            </button>
          </div>
        )}

        {/* --- STEP 2: PHONE INPUT (Direct Login) --- */}
        {step === 'phone' && (
          <form onSubmit={handleLogin} className="space-y-6 animate-fade-in">
            <div className="text-center">
              <h2 className="text-xl font-bold">Welcome Farmer</h2>
              <p className="text-gray-300 text-sm">Log in to access your advisory</p>
            </div>

            <div className="bg-black/20 rounded-xl p-3 flex items-center border border-white/10 focus-within:border-green-400/50 focus-within:bg-black/30 transition-all">
              <span className="pl-2 pr-3 font-bold text-gray-400 border-r border-gray-600">+91</span>
              <input 
                type="tel" 
                maxLength="10"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="98765 00000"
                className="bg-transparent w-full p-2 outline-none text-xl font-bold placeholder-gray-500 text-white tracking-widest"
                autoFocus
              />
              <Phone size={20} className="text-green-400 opacity-80" />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 disabled:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Login Securely <ArrowRight size={20} /></>}
            </button>
            
            <p className="text-xs text-center opacity-50 flex items-center justify-center gap-1">
              <ShieldCheck size={12} /> No OTP Required for Demo
            </p>
          </form>
        )}

      </div>

      <div className="absolute bottom-6 text-white/40 text-xs font-medium">
        Secure Kisan Login • ID: 25010-PUNJAB
      </div>
    </div>
  );
};

export default Landing;
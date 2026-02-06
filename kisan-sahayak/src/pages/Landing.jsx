import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth"; 
import { auth } from "../firebase"; 
import { Mic, ArrowRight, Phone, CheckCircle, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('lang');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']); 
  const [loading, setLoading] = useState(false);
  const [confirmObj, setConfirmObj] = useState(null);
  
  const inputRefs = useRef([]);

  // --- RECAPTCHA SETUP (Fixed for Retry) ---
  const setupRecaptcha = () => {
    // If it exists, clear it first to avoid "Already Rendered" error
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }

    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': () => console.log("Recaptcha Verified")
    });
  };

  // --- SEND SMS ---
  const handleSendOtp = async (e) => {
    e.preventDefault();
    const phoneNumber = mobile.startsWith('+91') ? mobile : `+91${mobile}`;
    if (phoneNumber.length < 13) return alert("Enter valid number (e.g. 9876543210)");

    setLoading(true);
    
    try {
      setupRecaptcha(); // Always setup a fresh one
      const appVerifier = window.recaptchaVerifier;
      
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      window.confirmationResult = confirmationResult;
      setConfirmObj(confirmationResult);
      setStep('otp');
    } catch (error) {
      console.error("SMS Error:", error);
      // Reset ReCAPTCHA if it failed so user can try again immediately
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
      alert("SMS Failed! If testing, check console logs or use Test Number.");
    } finally {
      setLoading(false);
    }
  };

  // --- VERIFY OTP ---
  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) return alert("Enter 6-digit OTP");

    setLoading(true);
    try {
      await confirmObj.confirm(enteredOtp);
      navigate('/setup');
    } catch (error) {
      alert("Invalid OTP! Try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- RESET LOGIC (Fixes the "Go Back" bug) ---
  const resetLogin = () => {
    setStep('phone');
    setOtp(['', '', '', '', '', '']);
    // Clear the verifier so it doesn't get stuck
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
      window.recaptchaVerifier = null;
    }
  };

  // UI Helpers
  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (val && index < 5) inputRefs.current[index + 1].focus();
  };

  // --- ENTER KEY SUPPORT ---
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    // Added Enter Key Support
    if (e.key === 'Enter') {
      handleVerifyOtp();
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-gray-900 overflow-hidden font-sans">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-950 to-black z-0"></div>
      <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div id="recaptcha-container"></div>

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
            
            <button 
              onClick={() => { localStorage.setItem('appLang', 'hi'); setStep('phone'); }}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 p-4 rounded-xl flex items-center justify-between shadow-lg transform transition active:scale-[0.98] border border-white/10 group cursor-pointer"
            >
              <div className="text-left flex flex-col justify-center">
                <span className="block text-xl font-bold leading-tight">हिंदी / ਪੰਜਾਬੀ</span>
                <span className="text-[10px] text-green-100 font-medium opacity-80 mt-1">Recommended</span>
              </div>
              <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
                <Mic size={20} />
              </div>
            </button>

            <button 
              onClick={() => { localStorage.setItem('appLang', 'en'); setStep('phone'); }}
              className="w-full bg-white/5 hover:bg-white/10 p-4 rounded-xl text-left font-bold border border-white/10 text-gray-200 transition-colors flex justify-between items-center cursor-pointer active:scale-[0.98]"
            >
              <span className="text-lg">English</span>
              <span className="text-[10px] opacity-50 border border-white/20 px-2 py-1 rounded">Second Choice</span>
            </button>
          </div>
        )}

        {/* --- STEP 2: PHONE INPUT --- */}
        {step === 'phone' && (
          <form onSubmit={handleSendOtp} className="space-y-6 animate-fade-in">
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
              {loading ? <Loader2 className="animate-spin" /> : <>Send OTP <ArrowRight size={20} /></>}
            </button>
            <p className="text-xs text-center opacity-50 flex items-center justify-center gap-1">
              <ShieldCheck size={12} /> Secure & Verified
            </p>
          </form>
        )}

        {/* --- STEP 3: OTP VERIFY --- */}
        {step === 'otp' && (
          <div className="space-y-6 text-center animate-fade-in">
            <div>
              <h2 className="text-xl font-bold">Verify OTP</h2>
              <p className="text-gray-300 text-sm">Code sent to +91 {mobile}</p>
            </div>

            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={el => inputRefs.current[index] = el}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={e => handleOtpChange(e, index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  className="w-10 h-14 bg-white/10 border border-white/20 rounded-lg text-center text-2xl font-bold outline-none focus:bg-white/20 focus:border-green-400 transition-all shadow-inner"
                />
              ))}
            </div>

            <button 
              onClick={handleVerifyOtp} 
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 disabled:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Verify & Login <CheckCircle size={20} /></>}
            </button>
            
            <div className="flex justify-between items-center text-sm px-2 mt-4">
              <button onClick={resetLogin} className="text-gray-400 hover:text-white underline cursor-pointer">
                Change Number
              </button>
              <button onClick={handleSendOtp} className="text-green-400 hover:text-green-300 flex items-center gap-1 font-bold cursor-pointer">
                <RefreshCw size={14} /> Resend
              </button>
            </div>
          </div>
        )}

      </div>

      <div className="absolute bottom-6 text-white/40 text-xs font-medium">
        Secure Kisan Login • ID: 25010-PUNJAB
      </div>
    </div>
  );
};

export default Landing;
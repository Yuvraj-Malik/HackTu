import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mic,
  ArrowRight,
  Phone,
  Lock,
  CheckCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  // State Machine: 'lang' -> 'phone' -> 'otp'
  const [step, setStep] = useState("lang");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30); // Resend timer

  // Ref for auto-focusing OTP inputs
  const inputRefs = useRef([]);

  // Timer Logic
  useEffect(() => {
    let interval;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleLanguage = (lang) => {
    localStorage.setItem("appLang", lang);
    setStep("phone");
  };

  // --- 1. SEND OTP LOGIC ---
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (mobile.length < 10)
      return alert("Please enter a valid 10-digit number");

    setLoading(true);

    // --- BACKEND INTEGRATION ZONE ---
    try {
      // UNCOMMENT THIS WHEN BACKEND IS READY:
      /*
      const res = await fetch('YOUR_API_URL/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: mobile })
      });
      if (!res.ok) throw new Error('Failed to send');
      */

      // MOCK FALLBACK (For Demo):
      await new Promise((r) => setTimeout(r, 1500)); // Fake network delay
      setStep("otp");
      setTimer(30); // Reset timer
      console.log("Mock OTP sent to:", mobile);
    } catch (err) {
      alert("Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- 2. VERIFY OTP LOGIC ---
  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length !== 4) return alert("Enter full OTP");

    setLoading(true);

    try {
      // --- BACKEND INTEGRATION ZONE ---
      /*
      const res = await fetch('YOUR_API_URL/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: mobile, otp: enteredOtp })
      });
      const data = await res.json();
      if (data.success) {
         localStorage.setItem('token', data.token); // Save auth token
         navigate('/setup');
      } else {
         alert("Wrong OTP");
      }
      */

      // MOCK FALLBACK:
      await new Promise((r) => setTimeout(r, 1500));

      if (enteredOtp === "1234") {
        navigate("/setup");
      } else {
        alert("Invalid OTP! (Hint: Try 1234)");
        setOtp(["", "", "", ""]); // Clear inputs
        inputRefs.current[0].focus(); // Focus first box
      }
    } finally {
      setLoading(false);
    }
  };

  // Helper: Handle Typing in OTP Boxes
  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return; // Only numbers

    const newOtp = [...otp];

    // Allow pasting full OTP
    if (val.length > 1) {
      const pasted = val.slice(0, 4).split("");
      setOtp(pasted);
      // Focus last filled box
      if (pasted.length === 4) inputRefs.current[3].focus();
      return;
    }

    newOtp[index] = val;
    setOtp(newOtp);

    // Auto-advance to next box
    if (val && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Helper: Handle Backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-gray-900">
      {/* --- BACKGROUND (Fixed to never look gray) --- */}
      {/* 1. Reliable Fallback Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-black z-0"></div>

      {/* 2. Image Overlay (Using a reliable Wikimedia URL for Punjab Fields) */}
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Paddy_fields_Punjab.JPG"
        alt="Punjab Fields"
        className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay z-0"
      />

      {/* --- GLASS CARD (The Main UI) --- */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-white animate-fade-in ring-1 ring-white/10">
        {/* LOGO */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-tr from-green-500 to-emerald-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-900/50">
            <span className="text-4xl filter drop-shadow-md">🌾</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Kisan Sahayak</h1>
          <p className="text-green-200 text-sm font-medium">
            Govt of Punjab Initiative
          </p>
        </div>

        {/* --- STEP 1: LANGUAGE --- */}
        {step === "lang" && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-center text-lg font-medium mb-2 opacity-90">
              Select Language / भाषा चुनें
            </p>

            <button
              onClick={() => handleLanguage("hi")}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 p-4 rounded-xl flex items-center justify-between shadow-lg transform transition active:scale-95 border border-white/10 group"
            >
              <div className="text-left">
                <span className="block text-2xl font-bold">हिंदी / ਪੰਜਾਬੀ</span>
                <span className="text-xs text-green-100">Recommended</span>
              </div>
              <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition">
                <Mic size={24} />
              </div>
            </button>

            <button
              onClick={() => handleLanguage("en")}
              className="w-full bg-white/5 hover:bg-white/10 p-4 rounded-xl text-left font-bold border border-white/10 text-gray-200 transition-colors"
            >
              English
            </button>
          </div>
        )}

        {/* --- STEP 2: PHONE INPUT --- */}
        {step === "phone" && (
          <form onSubmit={handleSendOtp} className="space-y-6 animate-fade-in">
            <div className="text-center">
              <h2 className="text-2xl font-bold">Welcome Farmer</h2>
              <p className="text-gray-300 text-sm">
                Log in to access your advisory
              </p>
            </div>

            <div className="bg-black/20 rounded-xl p-3 flex items-center border border-white/10 focus-within:border-green-400/50 focus-within:bg-black/30 transition-all">
              <span className="pl-2 pr-3 font-bold text-gray-400 border-r border-gray-600">
                +91
              </span>
              <input
                type="tel"
                maxLength="10"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))} // Only numbers
                placeholder="98765 00000"
                className="bg-transparent w-full p-2 outline-none text-xl font-bold placeholder-gray-500 text-white tracking-widest"
                autoFocus
              />
              <Phone size={20} className="text-green-400 opacity-80" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 disabled:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Send OTP <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        )}

        {/* --- STEP 3: OTP VERIFY --- */}
        {step === "otp" && (
          <div className="space-y-6 text-center animate-fade-in">
            <div>
              <h2 className="text-2xl font-bold">Verify OTP</h2>
              <p className="text-gray-300 text-sm">Code sent to +91 {mobile}</p>
            </div>

            <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-14 h-16 bg-white/10 border border-white/20 rounded-xl text-center text-3xl font-bold outline-none focus:bg-white/20 focus:border-green-400 transition-all shadow-inner"
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 disabled:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Verify & Login <CheckCircle size={20} />
                </>
              )}
            </button>

            <div className="flex justify-between items-center text-sm px-2">
              <button
                onClick={() => setStep("phone")}
                className="text-gray-400 hover:text-white"
              >
                Change Number
              </button>

              {timer > 0 ? (
                <span className="text-gray-500">Resend in {timer}s</span>
              ) : (
                <button
                  onClick={handleSendOtp}
                  className="text-green-400 hover:text-green-300 flex items-center gap-1 font-bold"
                >
                  <RefreshCw size={14} /> Resend OTP
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="absolute bottom-6 text-white/40 text-xs font-medium">
        Secure Kisan Login • ID: 25010-PUNJAB
      </div>
    </div>
  );
};

export default Landing;

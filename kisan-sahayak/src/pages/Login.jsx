import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Phone, ArrowRight, Loader2, CheckCircle } from 'lucide-react';

const Login = ({ lang }) => {
  const navigate = useNavigate();
  const isHindi = lang === 'hi';

  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Send OTP (Simulated)
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      alert("Please enter a valid 10-digit number");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(code);
      setOtpSent(true);
      setLoading(false);
      alert(`[Kisan Sahayak Mock SMS]\n\nYour Login OTP is: ${code}`);
    }, 1500);
  };

  // 2. Verify & Save to LocalStorage
  const handleVerify = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      
      // ✅ Check existing user
      const existingUser = JSON.parse(localStorage.getItem('userProfile'));
      
      if (existingUser && existingUser.phone === phone && existingUser.isProfileComplete) {
        // User exists -> Go to Dashboard
        navigate('/dashboard');
      } else {
        // New User -> Create Partial Profile -> Go to Setup
        const partialProfile = { phone: phone, isProfileComplete: false };
        
        // 🟢 CRITICAL: Saving Phone here so Setup page can read it
        localStorage.setItem('userProfile', JSON.stringify(partialProfile));
        navigate('/setup');
      }
      
      // Force App state update
      window.dispatchEvent(new Event('storage'));

    } else {
      alert("Incorrect OTP");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl animate-fade-in-up">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Login</h1>
          <p className="text-gray-500 mt-1">Enter your number to continue</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="relative">
              <div className="absolute left-4 top-3.5 text-gray-500 font-bold border-r pr-3">+91</div>
              <input 
                type="number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-20 p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none font-bold text-lg"
                placeholder="00000 00000"
                autoFocus
              />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
              {loading ? <Loader2 className="animate-spin" /> : <>Get OTP <ArrowRight size={20} /></>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-6 animate-fade-in">
             <div className="text-center">
              <p className="text-gray-500 mb-4">OTP sent to <b>+91 {phone}</b></p>
              <input 
                type="number"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full text-center p-4 text-3xl font-bold tracking-[0.5em] bg-green-50 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="••••"
                maxLength={4}
                autoFocus
              />
            </div>
            <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
              Verify & Login <CheckCircle size={20} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
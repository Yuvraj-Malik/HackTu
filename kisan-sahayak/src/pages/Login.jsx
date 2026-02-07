// File: src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { translations } from '../utils/translations';
import { ChevronLeft, Sprout } from 'lucide-react';

const Login = ({ lang, onLogin }) => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  
  // Safety check for language
  const t = translations[lang] || translations['en'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phone.length !== 10) {
      setError(t.errorPhone);
      return;
    }
    // Save phone and go to Setup
    onLogin(phone);
    navigate('/setup'); 
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
      {/* Back Button */}
      <button onClick={() => navigate('/')} className="absolute top-6 left-6 p-2 bg-white rounded-full shadow-sm hover:bg-green-100 text-green-700">
        <ChevronLeft size={24} />
      </button>

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <Sprout className="text-green-600" size={28} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">{t.loginTitle}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.phoneLabel}</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-gray-500 font-medium">+91</span>
              <input
                type="number"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
                className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-lg"
                placeholder={t.phonePlaceholder}
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all">
            {t.loginButton}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
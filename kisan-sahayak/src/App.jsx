import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';

// Import Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdvisoryInput from './pages/AdvisoryInput';
import AdvisoryResult from './pages/AdvisoryResult';
import PestCheck from './pages/PestCheck';
import MandiPrices from './pages/MandiPrices';
import Schemes from './pages/Schemes';

// Import Components
import ChatBot from './components/ChatBot'; 
import ProfileSetup from './components/ProfileSetup'; 

// Layout Component to handle ChatBot Visibility
const MainLayout = ({ children }) => {
  const location = useLocation();
  const hideChatBotOn = ['/', '/login', '/setup'];
  const showChatBot = !hideChatBotOn.includes(location.pathname);

  return (
    <>
      {children}
      {showChatBot && <ChatBot />}
    </>
  );
};

function App() {
  // 🟢 FIX 1: Load language from Storage or default to 'en'
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('appLang') || 'en';
  });

  // 🟢 FIX 2: Load User Profile from Storage so it survives Refresh
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('userProfile');
    return savedUser ? JSON.parse(savedUser) : { phone: '', name: '', landSize: '', crops: [] };
  });

  // Helper to update User Data (and sync to storage)
  const handleLogin = (phone) => {
    const newUser = { ...user, phone };
    setUser(newUser);
    localStorage.setItem('userProfile', JSON.stringify(newUser));
  };
  
  const handleProfileComplete = (details) => {
    const newUser = { ...user, ...details };
    setUser(newUser);
    localStorage.setItem('userProfile', JSON.stringify(newUser));
  };

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Landing onLanguageSelect={setLanguage} />} />
          <Route path="/login" element={<Login lang={language} onLogin={handleLogin} />} />
          <Route path="/setup" element={<ProfileSetup lang={language} onComplete={handleProfileComplete} />} />
          
          {/* Dashboard now reads the persistent 'user' state */}
          <Route path="/dashboard" element={<Dashboard user={user} lang={language} />} />
          
          <Route path="/advisory/new" element={<AdvisoryInput />} />
          <Route path="/advisory/result" element={<AdvisoryResult />} />
          <Route path="/pest-check" element={<PestCheck />} />
          <Route path="/mandi" element={<MandiPrices />} />
          <Route path="/schemes" element={<Schemes />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
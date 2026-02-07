import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from './components/DashboardLayout'; 

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './pages/Dashboard';
import AdvisoryInput from './pages/AdvisoryInput';
import AdvisoryResult from './pages/AdvisoryResult';
import PestCheck from './pages/PestCheck';
import MandiPrices from './pages/MandiPrices';
import Schemes from './pages/Schemes';
import TalkToExpert from './pages/TalkToExpert'; // 🟢 IMPORT THIS

// Components
import ChatBot from './components/ChatBot'; 

function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('appLang') || 'en';
  });

  return (
    <BrowserRouter>
      <ChatBot />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Landing onLanguageSelect={setLanguage} />} />
        <Route path="/login" element={<Login lang={language} />} />
        <Route path="/setup" element={<ProfileSetup lang={language} />} />

        {/* PROTECTED ROUTES */}
        <Route element={<DashboardLayout />}>
           <Route path="/dashboard" element={<Dashboard lang={language} />} />
           <Route path="/advisory/new" element={<AdvisoryInput />} />
           <Route path="/advisory/result" element={<AdvisoryResult />} />
           <Route path="/pest-check" element={<PestCheck />} />
           <Route path="/mandi" element={<MandiPrices />} />
           <Route path="/schemes" element={<Schemes />} />
           
           {/* 🟢 NEW ROUTE ADDED HERE */}
           <Route path="/expert" element={<TalkToExpert />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
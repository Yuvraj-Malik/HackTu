import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from './components/DashboardLayout'; 

// Pages
import Landing from './pages/Landing';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './pages/Dashboard';
import AdvisoryInput from './pages/AdvisoryInput';
import AdvisoryResult from './pages/AdvisoryResult';
import PestCheck from './pages/PestCheck';
import MandiPrices from './pages/MandiPrices';
import Schemes from './pages/Schemes';
import TalkToExpert from './pages/TalkToExpert';

function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('appLang') || 'en';
  });

  return (
    <BrowserRouter>
      {/* 🔴 REMOVED CHATBOT FROM HERE */}

      <Routes>
        {/* PUBLIC ROUTES (No Chatbot) */}
        <Route path="/" element={<Landing onLanguageSelect={setLanguage} />} />
        <Route path="/setup" element={<ProfileSetup lang={language} />} />
        
        {/* Redirect old login to setup */}
        <Route path="/login" element={<Navigate to="/setup" />} />

        {/* PROTECTED ROUTES (Chatbot will be inside DashboardLayout) */}
        <Route element={<DashboardLayout />}>
           <Route path="/dashboard" element={<Dashboard lang={language} />} />
           <Route path="/advisory/new" element={<AdvisoryInput />} />
           <Route path="/advisory/result" element={<AdvisoryResult />} />
           <Route path="/pest-check" element={<PestCheck />} />
           <Route path="/mandi" element={<MandiPrices />} />
           <Route path="/schemes" element={<Schemes />} />
           <Route path="/expert" element={<TalkToExpert />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
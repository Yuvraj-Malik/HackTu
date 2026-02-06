import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Pages
import Landing from './pages/Landing';
import Setup from './pages/Setup';
import Dashboard from './pages/Dashboard';
import AdvisoryInput from './pages/AdvisoryInput';
import AdvisoryResult from './pages/AdvisoryResult';
import PestCheck from './pages/PestCheck';
import MandiPrices from './pages/MandiPrices';
import Schemes from './pages/Schemes';

// Import ChatBot
import ChatBot from './components/ChatBot'; // <--- NEW IMPORT

function App() {
  return (
    <BrowserRouter>
      {/* 1. Routes serve the pages */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/advisory/new" element={<AdvisoryInput />} />
        <Route path="/advisory/result" element={<AdvisoryResult />} />
        <Route path="/pest-check" element={<PestCheck />} />
        <Route path="/mandi" element={<MandiPrices />} />
        <Route path="/schemes" element={<Schemes />} />
      </Routes>

      {/* 2. ChatBot lives here, floating on top of everything */}
      <ChatBot /> 
      
    </BrowserRouter>
  );
}

export default App;
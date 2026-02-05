import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 1. Import all your real pages
import Landing from "./pages/Landing";
import Setup from "./pages/Setup";
import Dashboard from "./pages/Dashboard";
import AdvisoryInput from "./pages/AdvisoryInput";
import AdvisoryResult from "./pages/AdvisoryResult";
import PestCheck from "./pages/PestCheck";
import MandiPrices from "./pages/MandiPrices";
import Schemes from "./pages/Schemes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Entry Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/setup" element={<Setup />} />

        {/* Main App */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Feature Pages */}
        <Route path="/advisory/new" element={<AdvisoryInput />} />
        <Route path="/advisory/result" element={<AdvisoryResult />} />
        <Route path="/pest-check" element={<PestCheck />} />
        <Route path="/mandi" element={<MandiPrices />} />
        <Route path="/schemes" element={<Schemes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

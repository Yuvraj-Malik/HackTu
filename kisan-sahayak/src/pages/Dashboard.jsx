import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sprout,
  Bug,
  Coins,
  ScrollText,
  CloudRain,
  Wind,
  Menu,
  Mic,
  Home,
  User,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ district: "Patiala" });

  // Load user data on mount
  useEffect(() => {
    const saved = localStorage.getItem("userProfile");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // Features Configuration (English + Hindi)
  const features = [
    {
      id: "advisory",
      title: "Crop Advisory",
      hindi: "फसल सलाह",
      icon: <Sprout size={40} />,
      color: "bg-green-100 text-green-700",
      path: "/advisory/new",
    },
    {
      id: "pest",
      title: "Pest Check",
      hindi: "कीड़ा जांच",
      icon: <Bug size={40} />,
      color: "bg-red-100 text-red-600",
      path: "/pest-check",
    },
    {
      id: "mandi",
      title: "Mandi Prices",
      hindi: "मंडी भाव",
      icon: <Coins size={40} />,
      color: "bg-yellow-100 text-yellow-700",
      path: "/mandi",
    },
    {
      id: "schemes",
      title: "Govt Schemes",
      hindi: "सरकारी योजनाएं",
      icon: <ScrollText size={40} />,
      color: "bg-blue-100 text-blue-700",
      path: "/schemes",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      {/* --- SIDEBAR (Desktop Only) --- */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r h-screen fixed left-0 top-0 z-20">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-kisan-green flex items-center gap-2">
            <User /> Kisan Sahayak
          </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem
            icon={<Home size={20} />}
            label="Dashboard"
            onClick={() => navigate("/dashboard")}
            active
          />
          <SidebarItem
            icon={<Sprout size={20} />}
            label="Crop Advisory"
            onClick={() => navigate("/advisory/new")}
          />
          <SidebarItem
            icon={<Bug size={20} />}
            label="Pest Check"
            onClick={() => navigate("/pest-check")}
          />
          <SidebarItem
            icon={<Coins size={20} />}
            label="Mandi Prices"
            onClick={() => navigate("/mandi")}
          />
          <SidebarItem
            icon={<ScrollText size={20} />}
            label="Schemes"
            onClick={() => navigate("/schemes")}
          />

          {/* Add your new Expert Feature here */}
          <SidebarItem
            icon={<User size={20} />}
            label="Talk to Expert"
            onClick={() => navigate("/experts")}
          />
        </nav>
        <div className="p-4 border-t bg-gray-50">
          <p className="text-sm text-gray-500">District: {user.district}</p>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 md:ml-64 p-4 pb-24 md:p-8">
        {/* Top Header (Mobile & Desktop) */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Namaste, Farmer 🙏
            </h1>
            <p className="text-gray-500 text-sm">Welcome to your smart farm.</p>
          </div>
          <button className="md:hidden bg-white p-2 rounded-full shadow-sm">
            <Menu size={24} />
          </button>
        </header>

        {/* Weather Widget (The "Context" Panel) */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CloudRain className="opacity-90" />
              <span className="text-sm font-medium opacity-90">
                Weather Alert
              </span>
            </div>
            <h2 className="text-3xl font-bold">
              24°C{" "}
              <span className="text-lg font-normal opacity-80">/ Cloudy</span>
            </h2>
            <p className="text-sm mt-2 bg-white/20 inline-block px-2 py-1 rounded">
              🌧️ Heavy rain expected tomorrow.
            </p>
          </div>
          <Wind size={48} className="opacity-50 animate-pulse" />
        </div>

        {/* Grid of Big Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all flex flex-col items-center text-center gap-4 group h-48 justify-center cursor-pointer"
            >
              <div
                className={`p-4 rounded-full ${item.color} group-hover:scale-110 transition-transform`}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium">
                  {item.hindi}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* --- BOTTOM NAVIGATION (Mobile Only) --- */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-3 flex justify-around items-center z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <NavIcon icon={<Home size={24} />} label="Home" active />

        {/* Floating Mic Button */}
        <div className="-mt-8 bg-kisan-green p-4 rounded-full shadow-lg border-4 border-white">
          <Mic className="text-white" size={28} />
        </div>

        <NavIcon icon={<User size={24} />} label="Profile" />
      </div>
    </div>
  );
};

// Simple helper components for cleaner code
const SidebarItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left
      ${active ? "bg-green-50 text-kisan-green font-bold border-r-4 border-kisan-green" : "text-gray-600 hover:bg-gray-50"}`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const NavIcon = ({ icon, label, active }) => (
  <div
    className={`flex flex-col items-center ${active ? "text-kisan-green" : "text-gray-400"}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </div>
);

export default Dashboard;

import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Sprout, Bug, Store, FileText, MapPin, 
  Wind, CloudRain, LogOut, User, Menu, Settings, ChevronDown, 
  Edit3, X, Save, Check
} from 'lucide-react';

// Crop Options for the Edit Modal
const CROP_OPTIONS = [
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'maize', icon: '🌽', label: 'Maize' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
  { id: 'cotton', icon: '🌿', label: 'Cotton' },
  { id: 'other', icon: '❓', label: 'Other' }
];

const Dashboard = ({ lang }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHindi = lang === 'hi';
  
  // --- STATE ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [district, setDistrict] = useState(user?.district || 'Detecting...');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); // <--- Controls the Modal
  
  // Form State for Editing
  const [editFormData, setEditFormData] = useState({
    name: '',
    landSize: '',
    crops: [],
    otherCropName: ''
  });

  const profileMenuRef = useRef(null);

  // --- 1. Load Data for Edit Modal ---
  useEffect(() => {
    if (user) {
      setEditFormData({
        name: user.name || '',
        landSize: user.landSize || '',
        crops: user.crops || [],
        otherCropName: '' // Reset this as we don't store it separately usually
      });
    }
  }, [user]);

  // --- 2. Auto-Detect Location ---
  useEffect(() => {
    if (user && (!user.district || user.district === 'Detecting...' || user.district === 'Punjab')) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=en`
              );
              const data = await response.json();
              const detectedPlace = data.address.state_district || data.address.city || "Punjab";
              setDistrict(detectedPlace);
              const updatedUser = { ...user, district: detectedPlace };
              setUser(updatedUser);
              localStorage.setItem('userProfile', JSON.stringify(updatedUser));
            } catch (error) { setDistrict('Punjab'); }
          },
          (error) => { setDistrict('Punjab'); }
        );
      }
    } else if (user?.district) {
      setDistrict(user.district);
    }
  }, [user]);

  // --- 3. Handlers ---
  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    navigate('/');
  };

  const toggleEditCrop = (cropLabel) => {
    // Determine ID based on label or just use label since we stored labels in array previously
    const currentCrops = editFormData.crops;
    if (currentCrops.includes(cropLabel)) {
      setEditFormData({ ...editFormData, crops: currentCrops.filter(c => c !== cropLabel) });
    } else {
      setEditFormData({ ...editFormData, crops: [...currentCrops, cropLabel] });
    }
  };

  const saveProfileChanges = () => {
    // Merge "Other" crop if typed
    let finalCrops = [...editFormData.crops];
    if (editFormData.otherCropName.trim()) {
      // Split by comma and add
      const extras = editFormData.otherCropName.split(',').map(s => s.trim()).filter(s => s);
      finalCrops = [...finalCrops, ...extras];
    }
    // Remove "Other" placeholder if it accidentally got in
    finalCrops = finalCrops.filter(c => c !== 'Other');

    const updatedUser = {
      ...user,
      name: editFormData.name,
      landSize: editFormData.landSize,
      crops: finalCrops
    };

    setUser(updatedUser);
    localStorage.setItem('userProfile', JSON.stringify(updatedUser));
    setIsEditModalOpen(false); // Close Modal
    setShowProfileMenu(false); // Close Menu
  };

  // Sidebar Menu Config
  const menuItems = [
    { name: isHindi ? 'डैशबोर्ड' : 'Dashboard', icon: <LayoutDashboard size={20}/>, path: '/dashboard' },
    { name: isHindi ? 'फसल सलाह' : 'Crop Advisory', icon: <Sprout size={20}/>, path: '/advisory/new' },
    { name: isHindi ? 'कीट जांच' : 'Pest Check', icon: <Bug size={20}/>, path: '/pest-check' },
    { name: isHindi ? 'मंडी भाव' : 'Mandi Prices', icon: <Store size={20}/>, path: '/mandi' },
    { name: isHindi ? 'योजनाएं' : 'Schemes', icon: <FileText size={20}/>, path: '/schemes' },
  ];

  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans overflow-hidden relative">
      
      {/* =======================
          SIDEBAR (Left Panel)
      ======================== */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
        <div>
          <div className="p-6 flex items-center gap-2 border-b border-gray-100">
            <div className="bg-green-100 p-2 rounded-lg"><Sprout className="text-green-600" size={24} /></div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">Kisan Sahayak</span>
          </div>
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.path ? 'bg-green-50 text-green-700 border-l-4 border-green-600' : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'
                }`}
              >
                {item.icon} {item.name}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 rounded-lg p-3 flex items-center gap-3">
            <MapPin size={18} className="text-green-600" />
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Location</p>
              <p className="text-sm font-bold text-gray-700">{district}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* =======================
          MAIN CONTENT (Right)
      ======================== */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        
        {/* TOP HEADER */}
        <div className="flex justify-between items-center mb-8 bg-white p-4 md:bg-transparent md:p-0 rounded-2xl shadow-sm md:shadow-none">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
              Namaste, {user.name.split(' ')[0]} <span className="animate-wave">👋</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">Welcome to your smart farm dashboard.</p>
          </div>

          {/* PROFILE BUTTON (No Text, Just Avatar) */}
          <div className="relative" ref={profileMenuRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 to-emerald-600 text-white font-bold shadow-md hover:shadow-lg transition-all"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>

            {/* DROPDOWN MENU */}
            {showProfileMenu && (
              <div className="absolute right-0 top-12 w-60 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-fade-in-up">
                <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                  <h4 className="font-bold text-gray-800 text-sm">{user.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">+91 {user.phone}</p>
                </div>
                <div className="p-2 space-y-1">
                  <button 
                    onClick={() => { setIsEditModalOpen(true); setShowProfileMenu(false); }} 
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors text-left"
                  >
                    <Edit3 size={16} /> Edit Profile
                  </button>
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* WEATHER BANNER */}
        <div className="bg-[#2563EB] rounded-2xl p-6 md:p-8 text-white shadow-lg shadow-blue-500/20 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-blue-100 text-sm font-medium mb-2">
                <CloudRain size={16} /> Weather Alert
              </div>
              <h2 className="text-4xl font-bold mb-2">24°C <span className="text-xl font-normal opacity-80">/ Clear</span></h2>
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                Good conditions for spraying.
              </div>
            </div>
            <Wind size={64} className="text-white opacity-80 hidden md:block" />
          </div>
        </div>

        {/* FARM STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden">
              <div className="bg-green-100 p-3 rounded-full z-10"><MapPin className="text-green-600" size={24} /></div>
              <div className="z-10">
                <p className="text-gray-500 text-xs uppercase font-bold">Total Land</p>
                <p className="text-xl font-bold text-gray-800">{user.landSize} Acres</p>
              </div>
              <MapPin className="absolute right-[-10px] bottom-[-10px] text-green-50 w-24 h-24 rotate-12" />
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden">
              <div className="bg-orange-100 p-3 rounded-full z-10"><Sprout className="text-orange-600" size={24} /></div>
              <div className="z-10">
                <p className="text-gray-500 text-xs uppercase font-bold">Active Crops</p>
                <p className="text-lg font-bold text-gray-800 truncate max-w-[200px]">
                  {user.crops && user.crops.length > 0 ? user.crops.join(", ") : "None"}
                </p>
              </div>
              <Sprout className="absolute right-[-10px] bottom-[-10px] text-orange-50 w-24 h-24 rotate-12" />
           </div>
        </div>

        {/* QUICK SERVICES */}
        <h3 className="text-gray-800 font-bold mb-4 ml-1">Quick Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => navigate('/advisory/new')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer text-center group">
            <div className="bg-green-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"><Sprout className="text-green-600" size={28} /></div>
            <h3 className="font-bold text-gray-800 text-lg mb-1">{isHindi ? 'फसल सलाह' : 'Advisory'}</h3>
          </div>
          <div onClick={() => navigate('/pest-check')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer text-center group">
            <div className="bg-red-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"><Bug className="text-red-600" size={28} /></div>
            <h3 className="font-bold text-gray-800 text-lg mb-1">{isHindi ? 'कीट जांच' : 'Pest Check'}</h3>
          </div>
          <div onClick={() => navigate('/mandi')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer text-center group">
            <div className="bg-yellow-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"><Store className="text-yellow-600" size={28} /></div>
            <h3 className="font-bold text-gray-800 text-lg mb-1">{isHindi ? 'मंडी भाव' : 'Mandi'}</h3>
          </div>
          <div onClick={() => navigate('/schemes')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer text-center group">
            <div className="bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"><FileText className="text-blue-600" size={28} /></div>
            <h3 className="font-bold text-gray-800 text-lg mb-1">{isHindi ? 'योजनाएं' : 'Schemes'}</h3>
          </div>
        </div>

      </main>

      {/* =======================
          🟢 EDIT PROFILE MODAL
      ======================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-green-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Edit3 size={20} /> Edit Your Profile
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({...editFormData, name: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              {/* Land Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Land Size (Acres)</label>
                <input 
                  type="number" 
                  value={editFormData.landSize}
                  onChange={(e) => setEditFormData({...editFormData, landSize: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              {/* Crops Grid */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Crops</label>
                <div className="grid grid-cols-3 gap-2">
                  {CROP_OPTIONS.map((crop) => {
                    const isSelected = editFormData.crops.includes(crop.label);
                    return (
                      <button
                        key={crop.id}
                        onClick={() => toggleEditCrop(crop.label)}
                        className={`p-2 rounded-lg border text-sm flex flex-col items-center gap-1 transition-all ${
                          isSelected ? 'bg-green-100 border-green-500 text-green-800 font-bold' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-xl">{crop.icon}</span>
                        {crop.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Other Crop Input */}
              {editFormData.crops.includes('Other') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Specify Other Crops</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Mustard, Sugarcane"
                    value={editFormData.otherCropName}
                    onChange={(e) => setEditFormData({...editFormData, otherCropName: e.target.value})}
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg"
              >
                Cancel
              </button>
              <button 
                onClick={saveProfileChanges}
                className="px-6 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-md flex items-center gap-2"
              >
                <Save size={18} /> Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
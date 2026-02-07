import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Sprout, Bug, Store, FileText, MapPin, 
  LogOut, Edit3, X, Save, Menu, Sprout as SproutIcon
} from 'lucide-react';
import { PhoneCall } from 'lucide-react';

const CROP_OPTIONS = [
  { id: 'wheat', icon: '🌾', label: 'Wheat' },
  { id: 'rice', icon: '🍚', label: 'Rice' },
  { id: 'tomato', icon: '🍅', label: 'Tomato' },
  { id: 'maize', icon: '🌽', label: 'Maize' },
  { id: 'potato', icon: '🥔', label: 'Potato' },
  { id: 'cotton', icon: '🌿', label: 'Cotton' },
  { id: 'other', icon: '❓', label: 'Other' }
];

const SOIL_OPTIONS = [
  { id: 'Clay', label: 'Clay (Chikni)' },
  { id: 'Sandy', label: 'Sandy (Retli)' },
  { id: 'Loamy', label: 'Loamy (Domat)' },
  { id: 'Saline', label: 'Saline (Kallar)' },
];

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // --- USER STATE ---
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('userProfile')) || null;
  });

  const [locationName, setLocationName] = useState(user?.location || 'Punjab');
  const [showProfileSidebar, setShowProfileSidebar] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // 🟢 UPDATED: Added 'phone' to form state
  const [editFormData, setEditFormData] = useState({
    name: '', 
    phone: '', 
    landSize: '', 
    soil: '', 
    crops: [], 
    otherCropName: ''
  });

  // --- MENU ITEMS ---
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/>, path: '/dashboard' },
    { name: 'Crop Advisory', icon: <Sprout size={20}/>, path: '/advisory/new' },
    { name: 'Pest Check', icon: <Bug size={20}/>, path: '/pest-check' },
    { name: 'Talk to Expert', icon: <PhoneCall size={20}/>, path: '/expert' },
    { name: 'Mandi Prices', icon: <Store size={20}/>, path: '/mandi' },
    { name: 'Schemes', icon: <FileText size={20}/>, path: '/schemes' },
    // 🟢 UPDATED LINK
  ];

  // --- EDIT MODAL LOGIC ---
  useEffect(() => {
    if (user) {
      setEditFormData({
        name: user.name || '',
        phone: user.phone || '', // 🟢 Load Phone
        landSize: user.landSize || '',
        soil: user.soil || '',
        crops: user.crops || [],
        otherCropName: ''
      });
    }
  }, [user]);

  const saveProfileChanges = () => {
    let finalCrops = [...editFormData.crops];
    
    // Merge "Other" crops if typed
    if (editFormData.otherCropName.trim()) {
      const extras = editFormData.otherCropName.split(',').map(s => s.trim()).filter(s => s);
      finalCrops = [...finalCrops, ...extras];
    }
    // Remove the placeholder "Other" tag from the final list
    finalCrops = finalCrops.filter(c => c !== 'Other');

    const updatedUser = { 
      ...user, 
      name: editFormData.name, 
      phone: editFormData.phone, // 🟢 Save Phone
      landSize: editFormData.landSize, 
      soil: editFormData.soil, 
      crops: finalCrops 
    };
    
    setUser(updatedUser);
    localStorage.setItem('userProfile', JSON.stringify(updatedUser));
    setIsEditModalOpen(false);
    setShowProfileSidebar(false);
    window.location.reload(); 
  };

  const toggleEditCrop = (label) => {
    const current = editFormData.crops;
    if (current.includes(label)) setEditFormData({...editFormData, crops: current.filter(c => c !== label)});
    else setEditFormData({...editFormData, crops: [...current, label]});
  };

  if (!user) return <div className="p-10 text-center">Please Login</div>;

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans overflow-hidden">
      
      {/* --- LEFT SIDEBAR (FIXED) --- */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between z-20">
        <div>
          <div className="h-20 px-6 flex items-center gap-2 border-b border-gray-200">
            <div className="bg-green-100 p-2 rounded-lg"><SproutIcon className="text-green-600" size={24} /></div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">Kisan Sahayak</span>
          </div>
          
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-green-50 text-green-700 border-l-4 border-green-600' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'
                  }`}
                >
                  {item.icon} {item.name}
                </button>
              );
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 rounded-lg p-3 flex items-center gap-3">
            <MapPin size={18} className="text-green-600" />
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Location</p>
              <p className="text-sm font-bold text-gray-700">{locationName}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- RIGHT CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 h-20 px-8 flex justify-between items-center z-10 sticky top-0">
          <div>
            <h1 className="text-xl font-bold text-gray-800 hidden md:block">
              {menuItems.find(m => location.pathname.startsWith(m.path))?.name || 'Dashboard'}
            </h1>
            <button className="md:hidden text-gray-600"><Menu/></button> 
          </div>

          <div className="flex items-center gap-4">
             <span className="text-sm text-gray-500 hidden md:block">Welcome, <b>{user.name}</b></span>
             <button 
              onClick={() => setShowProfileSidebar(true)}
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-600 to-emerald-500 text-white font-bold border-2 border-black hover:shadow-lg active:scale-95 transition-all flex items-center justify-center"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
           <Outlet /> 
        </main>
      </div>

      {/* --- PROFILE SIDEBAR --- */}
      {showProfileSidebar && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setShowProfileSidebar(false)}></div>}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[70] transform transition-transform duration-300 ${showProfileSidebar ? 'translate-x-0' : 'translate-x-full'}`}>
         
         <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-green-50/50">
            <h3 className="font-bold text-gray-800">Profile</h3>
            <button onClick={() => setShowProfileSidebar(false)}><X size={20}/></button>
         </div>
         
         <div className="p-8 flex flex-col items-center border-b border-gray-100">
            <div className="w-20 h-20 rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-bold mb-3">{user.name.charAt(0)}</div>
            <h4 className="font-bold text-lg">{user.name}</h4>
            <div className="text-sm text-gray-500">+91 {user.phone}</div>
         </div>
         
         <div className="p-4 space-y-2">
            <button onClick={() => setIsEditModalOpen(true)} className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 rounded-xl"><Edit3 size={18}/> Edit Profile</button>
            <button onClick={() => { localStorage.removeItem('userProfile'); navigate('/'); }} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl"><LogOut size={18}/> Logout</button>
         </div>
      </div>

      {/* --- EDIT MODAL --- */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-0 overflow-hidden">
            <div className="bg-green-600 p-4 text-white flex justify-between items-center"><h3 className="font-bold">Edit Profile</h3><button onClick={() => setIsEditModalOpen(false)}><X/></button></div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
               
               {/* Name */}
               <div>
                 <label className="text-sm font-bold text-gray-700">Name</label>
                 <input className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none" value={editFormData.name} onChange={e=>setEditFormData({...editFormData, name: e.target.value})}/>
               </div>

               {/* 🟢 NEW: Phone Number Input */}
               <div>
                 <label className="text-sm font-bold text-gray-700">Phone Number</label>
                 <input className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none" value={editFormData.phone} onChange={e=>setEditFormData({...editFormData, phone: e.target.value})}/>
               </div>

               {/* Land Size */}
               <div>
                 <label className="text-sm font-bold text-gray-700">Land (Acres)</label>
                 <input type="number" className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none" value={editFormData.landSize} onChange={e=>setEditFormData({...editFormData, landSize: e.target.value})}/>
               </div>

               {/* Soil Type */}
               <div>
                  <label className="text-sm font-bold text-gray-700">Soil</label>
                  <select className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none" value={editFormData.soil} onChange={e=>setEditFormData({...editFormData, soil: e.target.value})}>
                     {SOIL_OPTIONS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
               </div>

               {/* Crops */}
               <div>
                 <label className="text-sm font-bold text-gray-700">Crops</label>
                 <div className="flex flex-wrap gap-2 mt-2">
                   {CROP_OPTIONS.map(c => (
                     <button key={c.id} onClick={() => toggleEditCrop(c.label)} className={`px-3 py-1 rounded-full text-xs border ${editFormData.crops.includes(c.label) ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}>{c.label}</button>
                   ))}
                 </div>
               </div>

               {/* 🟢 NEW: Input for 'Other' Crops */}
               {editFormData.crops.includes('Other') && (
                 <div className="animate-fade-in">
                   <label className="text-sm font-bold text-gray-700">Specify Other Crops</label>
                   <input 
                     type="text" 
                     placeholder="e.g. Mustard, Sugarcane"
                     className="w-full border p-2 rounded mt-1 focus:ring-2 focus:ring-green-500 outline-none" 
                     value={editFormData.otherCropName} 
                     onChange={e=>setEditFormData({...editFormData, otherCropName: e.target.value})}
                   />
                 </div>
               )}

            </div>
            <div className="p-4 border-t flex justify-end gap-2 bg-gray-50">
              <button onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg">Cancel</button>
              <button onClick={saveProfileChanges} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold shadow-md flex items-center gap-2"><Save size={18}/> Save</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DashboardLayout;
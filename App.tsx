import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AdminPanel from './components/AdminPanel';
import { AppView, ApkConfig } from './types';
import { Mic, Search, Bell, User as UserIcon, Home, Plus } from 'lucide-react';

// Default Config
const DEFAULT_CONFIG: ApkConfig = {
  version: '2.1.0',
  // Converted to direct download link for better user experience
  url: 'https://drive.google.com/uc?export=download&id=1bVzyg9ExLIrgecZVe5ylLiH_AqmcpSlf',
  releaseNotes: 'New update available! Download the latest version now.',
  lastUpdated: new Date().toISOString()
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  
  // APK Configuration State
  const [apkConfig, setApkConfig] = useState<ApkConfig>(DEFAULT_CONFIG);

  // Load config from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem('heartly_apk_config');
    if (savedConfig) {
      try {
        setApkConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error("Failed to parse saved config", e);
      }
    }
  }, []);

  const handleSaveConfig = (newConfig: ApkConfig) => {
    setApkConfig(newConfig);
    localStorage.setItem('heartly_apk_config', JSON.stringify(newConfig));
  };

  const handleEnterApp = () => {
    setIsLoggedIn(true);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView(AppView.LANDING);
  };

  const handleNavigateToAdmin = () => {
    setCurrentView(AppView.ADMIN);
  };

  // --- VIEW ROUTING ---

  if (currentView === AppView.ADMIN) {
    return (
      <AdminPanel 
        currentConfig={apkConfig}
        onSave={handleSaveConfig}
        onBack={() => setCurrentView(AppView.LANDING)}
      />
    );
  }

  if (currentView === AppView.LANDING && !isLoggedIn) {
    return (
      <LandingPage 
        onEnterApp={handleEnterApp} 
        onAdminClick={handleNavigateToAdmin}
        apkConfig={apkConfig}
      />
    );
  }

  // --- MOCKED APP DASHBOARD FOR DEMO ---
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans overflow-hidden flex flex-col">
      {/* App Navbar */}
      <header className="h-16 border-b border-white/5 bg-black/20 backdrop-blur-lg flex items-center justify-between px-4 sticky top-0 z-50">
         <div className="flex items-center space-x-2 text-violet-500">
             <Mic className="w-6 h-6" />
             <span className="font-bold text-lg text-white">Heartly</span>
         </div>
         <div className="flex items-center space-x-4">
             <button className="p-2 text-gray-400 hover:text-white"><Search className="w-5 h-5" /></button>
             <button className="p-2 text-gray-400 hover:text-white"><Bell className="w-5 h-5" /></button>
             <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 cursor-pointer" onClick={handleLogout} title="Click to Logout"></div>
         </div>
      </header>

      {/* App Content */}
      <main className="flex-1 overflow-y-auto p-4 pb-24">
         
         {/* Stories / Live Users */}
         <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar mb-6">
            {[1,2,3,4,5,6].map(i => (
                <div key={i} className="flex flex-col items-center space-y-2 min-w-[70px]">
                    <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-violet-500 to-fuchsia-500">
                        <div className="w-full h-full rounded-full bg-gray-900 border-2 border-black"></div>
                    </div>
                    <span className="text-xs text-gray-400">User {i}</span>
                </div>
            ))}
         </div>

         <h2 className="text-xl font-bold mb-4">Trending Rooms</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((room) => (
                <div key={room} className="bg-white/5 border border-white/5 rounded-2xl p-4 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-gray-700 border border-black"></div>
                            <div className="w-8 h-8 rounded-full bg-gray-600 border border-black"></div>
                            <div className="w-8 h-8 rounded-full bg-gray-500 border border-black flex items-center justify-center text-[10px] text-white font-bold">+24</div>
                        </div>
                        <div className="px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold flex items-center space-x-1">
                             <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                             <span>LIVE</span>
                        </div>
                    </div>
                    <h3 className="font-bold text-lg mb-1">Karaoke Night 🎤</h3>
                    <p className="text-sm text-gray-400 mb-4">Come sing your heart out! Everyone welcome.</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Hosted by Sarah</span>
                        <span>English</span>
                    </div>
                </div>
            ))}
         </div>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full h-16 bg-[#020205] border-t border-white/5 flex justify-around items-center px-2 z-40">
          <button className="flex flex-col items-center justify-center w-full h-full text-violet-500">
              <Home className="w-6 h-6" />
              <span className="text-[10px] mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-white">
              <Search className="w-6 h-6" />
              <span className="text-[10px] mt-1">Explore</span>
          </button>
          <div className="relative -top-6">
              <button className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-600/30 text-white">
                  <Plus className="w-8 h-8" />
              </button>
          </div>
          <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-white">
              <Mic className="w-6 h-6" />
              <span className="text-[10px] mt-1">Voice</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-white">
              <UserIcon className="w-6 h-6" />
              <span className="text-[10px] mt-1">Profile</span>
          </button>
      </nav>
    </div>
  );
};

export default App;
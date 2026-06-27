import React, { useState } from 'react';
import { Menu, Search, Bell, HelpCircle, Sun, Droplets, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Header({ toggleSidebar }) {
  const { currentPage, currentUser, setCurrentPage, showNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const getPageTitle = () => {
    switch (currentPage) {
      case 'home': return 'Home View & Portal Landing';
      case 'dashboard': return 'Urban Farming Central Dashboard';
      case 'urban-farm-records': return 'Urban Farm Records Directory';
      case 'ai-advisor': return 'AI Farming Advisor Copilot';
      case 'crop-recommendation': return 'Machine Learning Crop Recommendations';
      case 'smart-irrigation': return 'Smart Irrigation Planner & Hydro-Valves';
      case 'pest-detection': return 'Pest Detection Demo & Computer Vision';
      case 'sustainability': return 'Sustainability Metrics & Decarbonization';
      case 'reports': return 'Executive Reports & Official PDF Export';
      case 'admin-dashboard': return 'Admin Dashboard & System RBAC';
      case 'profile': return 'User Profile & Authorization';
      case 'settings': return 'Platform Settings & City Units';
      default: return 'Urban Farming Workspace';
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    showNotification(`Global search executed for: "${searchQuery}". Query routed to active urban index.`, 'info');
    setSearchQuery('');
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      {/* Mobile Menu Button & Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-lg lg:text-xl font-bold text-slate-800 tracking-tight">{getPageTitle()}</h2>
          <div className="hidden md:flex items-center gap-3 text-xs text-slate-500 mt-0.5 font-medium">
            <span className="flex items-center gap-1 text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200/60">
              <Building2 className="w-3.5 h-3.5" /> Metro Biome Active
            </span>
            <span className="flex items-center gap-1 text-cyan-600 font-semibold bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-200/60">
              <Droplets className="w-3.5 h-3.5" /> Drip Pulsing Online
            </span>
            <span className="text-slate-400">|</span>
            <span>Local Time: {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Quick Search & Profile Widgets */}
      <div className="flex items-center gap-3 lg:gap-5">
        <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search urban crops, rooftops, sensors..."
            className="w-full bg-slate-100/80 focus:bg-white pl-10 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all placeholder:text-slate-400 font-medium"
          />
        </form>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => showNotification("System Diagnostics: All AI Copilots and rooftop IoT sensors are fully operational.", "info")}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 relative transition-colors group"
            title="System Alerts"
          >
            <Bell className="w-5 h-5 group-hover:text-teal-600 transition-colors" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-teal-500 rounded-full ring-2 ring-white animate-pulse"></span>
          </button>

          <button 
            onClick={() => {
              setCurrentPage('settings');
              showNotification("Navigated to Platform Settings & Documentation.", "info");
            }}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors group hidden sm:flex"
            title="Platform Help"
          >
            <HelpCircle className="w-5 h-5 group-hover:text-teal-600 transition-colors" />
          </button>
        </div>

        {/* Profile Shortcut */}
        <div 
          onClick={() => setCurrentPage('profile')}
          className="flex items-center gap-3 pl-2 py-1 pr-3 rounded-2xl border border-slate-200/80 bg-slate-50 hover:bg-teal-50/50 hover:border-teal-200 cursor-pointer transition-all duration-200 group"
        >
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name}
            className="w-10 h-10 rounded-xl object-cover border border-slate-200 group-hover:ring-2 group-hover:ring-teal-500 transition-all"
          />
          <div className="hidden xl:block text-left">
            <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-teal-700 transition-colors">{currentUser.name}</p>
            <p className="text-xs text-slate-500 font-medium">{currentUser.title}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

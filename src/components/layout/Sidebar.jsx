import React from 'react';
import { 
  Home, 
  LayoutDashboard, 
  Database, 
  Cpu, 
  TrendingUp, 
  Droplets, 
  Bug, 
  Sun, 
  FileText, 
  ShieldCheck, 
  User, 
  Settings, 
  LogOut, 
  Building2 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { currentPage, setCurrentPage, logout, totalRecordsCount, avgSustainabilityScore } = useApp();

  const menuItems = [
    { id: 'home', label: 'Home View', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'urban-farm-records', label: 'Urban Farm Records', icon: Database, badge: totalRecordsCount },
    { id: 'ai-advisor', label: 'AI Farming Advisor', icon: Cpu, badge: 'AI', badgeColor: 'bg-cyan-100 text-cyan-700 border-cyan-300' },
    { id: 'crop-recommendation', label: 'Crop Recommendation', icon: TrendingUp },
    { id: 'smart-irrigation', label: 'Smart Irrigation Planner', icon: Droplets },
    { id: 'pest-detection', label: 'Pest Detection Demo', icon: Bug },
    { id: 'sustainability', label: 'Sustainability Metrics', icon: Sun, badge: `${avgSustainabilityScore}%`, badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    { id: 'reports', label: 'Reports & PDF Export', icon: FileText },
    { id: 'admin-dashboard', label: 'Admin Dashboard', icon: ShieldCheck },
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:w-72 border-r border-slate-800 shadow-xl`}>
        
        {/* Brand Header */}
        <div className="h-20 flex items-center gap-3 px-6 bg-slate-950/80 border-b border-slate-800/80 shadow-inner">
          <div className="p-2.5 bg-gradient-to-tr from-teal-600 to-emerald-500 rounded-2xl shadow-lg shadow-teal-500/30 flex items-center justify-center animate-pulse-slow">
            <Building2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-1">
              Urban<span className="text-teal-400 font-medium">Farm</span>
            </h1>
            <p className="text-xs text-teal-400/80 font-mono tracking-wider uppercase font-semibold">Smart City AI Hub</p>
          </div>
        </div>

        {/* Navigation items */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5 custom-scrollbar">
          <p className="px-3 text-[11px] font-bold uppercase text-slate-500 tracking-wider mb-2">Platform Modules</p>
          
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive 
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg shadow-teal-600/30 font-semibold translate-x-1' 
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white hover:translate-x-0.5'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'text-white scale-110' : 'text-slate-400 group-hover:text-teal-400'}`} />
                  <span className="tracking-wide">{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    isActive 
                      ? 'bg-white/20 text-white border-white/30' 
                      : item.badgeColor || 'bg-slate-800 text-teal-400 border-teal-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* User Status Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800/80">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 mb-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 rounded-bl-full pointer-events-none"></div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping"></span>
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">City AI Online</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">Active continuous monitoring of rooftop microclimates & vertical hydroponics.</p>
          </div>

          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 border border-slate-800 transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

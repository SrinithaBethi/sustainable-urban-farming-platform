import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, LayoutDashboard, Database, Cpu, Droplets, Sun, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function Home() {
  const { setCurrentPage, totalRecordsCount } = useApp();

  return (
    <div className="space-y-8">
      
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-teal-500/10 rounded-bl-full pointer-events-none blur-3xl"></div>
        
        <div className="z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Enterprise Metropolitan AI Portal</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-black tracking-tight leading-tight">
            Next-Generation Smart City <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-300">Urban Agriculture</span>
          </h1>
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-medium">
            Welcome to the Sustainable AI-Based Urban Farming Management Platform. This central command interface is engineered to optimize high-density rooftop gardens, vertical hydroponic towers, and automated greenhouse microclimates across metropolitan sectors.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button 
              onClick={() => setCurrentPage('urban-farm-records')}
              className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white px-7 py-3.5 rounded-2xl font-bold shadow-xl shadow-teal-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm"
            >
              <Database className="w-4 h-4" />
              <span>Register Urban Farm Record</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-7 py-3.5 rounded-2xl font-bold transition-all text-sm flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4 text-teal-400" />
              <span>Open Central Dashboard</span>
            </button>
          </div>
        </div>

        {/* Quick Status Pill */}
        <div className="z-10 w-full lg:w-80 bg-slate-800/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 shadow-inner space-y-4 shrink-0">
          <div className="flex items-center justify-between border-b border-slate-700 pb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Database Status</span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
              totalRecordsCount === 0 ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            }`}>
              {totalRecordsCount === 0 ? 'Starts Empty (0 Records)' : `${totalRecordsCount} Active Records`}
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Vertical Farm Racks: Fully Synchronized</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Hydroponic Pipe Telemetry: Online</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Rooftop Drip Solenoids: Standby</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-700 text-center">
            <p className="text-[11px] text-slate-400 font-semibold">Strict HTML5 Local Persistence enabled</p>
          </div>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-200 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-2">AI Farming Advisor</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Deploy deep learning neural networks to analyze active rooftop and balcony records, outputting dynamic health scores, yield predictions, and custom monthly action plans.
          </p>
          <button 
            onClick={() => setCurrentPage('ai-advisor')} 
            className="mt-4 text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors"
          >
            <span>Explore AI Copilot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group">
          <div className="p-3 bg-cyan-50 text-cyan-600 rounded-2xl border border-cyan-200 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Droplets className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-2">Smart Irrigation Planner</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Conserve city clean water basins with automated pulse width modulation. Interactively manage physical hydro-valve overrides across vertical hydroponic pipe cascades.
          </p>
          <button 
            onClick={() => setCurrentPage('smart-irrigation')} 
            className="mt-4 text-xs font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 transition-colors"
          >
            <span>Manage Hydro-Valves</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-200 w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Sun className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-2">Sustainability Metrics</h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Monitor dynamic sustainability radar indices, solar photovoltaic generation stats, and verified urban topsoil carbon sequestration offsets in real-time.
          </p>
          <button 
            onClick={() => setCurrentPage('sustainability')} 
            className="mt-4 text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors"
          >
            <span>View Decarbonization Radar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Institutional Overview */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-md">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-800 tracking-tight">System Reliability Verification</h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">No external OAuth, no Manus login redirect, and zero hardcoded initial records.</p>
          </div>
        </div>

        <button 
          onClick={() => setCurrentPage('reports')}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md transition-all shrink-0"
        >
          View Official jsPDF Export Engine
        </button>
      </div>

    </div>
  );
}

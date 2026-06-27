import React from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Wind, BatteryCharging, Trophy, Leaf, Droplets, CheckCircle2, Building2 } from 'lucide-react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  RadarController
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  RadarController
);

export default function SustainabilityMetrics() {
  const { 
    avgSustainabilityScore, 
    carbonFootprintSaved, 
    totalArea, 
    getSustainabilityRadarData, 
    showNotification,
    addActivity 
  } = useApp();

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    },
    scales: {
      r: {
        angleLines: { display: true },
        suggestedMin: 30,
        suggestedMax: 100,
      }
    }
  };

  const handleOptimizeGrid = () => {
    showNotification('Recalibrating solar inverters & rooftop battery storage parameters...', 'info');
    setTimeout(() => {
      showNotification('Smart micro-grid optimized. Surplus energy successfully routed to hydroponic pump storage.');
      addActivity('Sustainability Metrics', 'Autonomous load balancing completed for rooftop solar micro-grid.');
    }, 1000);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
            <Sun className="w-4 h-4" />
            <span>Decarbonization &amp; Clean City Telemetry</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Sustainability Metrics</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Real-time tracking of urban carbon sequestration, renewable micro-grid allocations, and water savings. Score dynamically recalculates based on active crop irrigation and biological medium inputs.
          </p>
        </div>

        <button 
          onClick={handleOptimizeGrid}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm shrink-0"
        >
          <BatteryCharging className="w-5 h-5" />
          <span>Optimize City Micro-Grid Load</span>
        </button>
      </div>

      {/* Summary Score Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-slate-900 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-bl-full pointer-events-none blur-xl"></div>
        
        <div className="flex items-center gap-6 z-10 w-full lg:w-auto">
          <div className="p-5 bg-teal-600 text-white rounded-3xl shadow-lg shadow-teal-600/30 shrink-0">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-teal-400 uppercase tracking-wider">Dynamic Urban Platform Score</p>
            <div className="flex items-baseline gap-3">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight">{avgSustainabilityScore}%</h2>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40">
                Top Tier Metropolitan Benchmark
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-md leading-relaxed pt-1">
              Reflects high adherence to vertical hydroponic systems, closed-loop water recirculation, and organic medium rotation across all {totalArea} sq.meters.
            </p>
          </div>
        </div>

        {/* Clean Energy Generation Stats */}
        <div className="grid grid-cols-2 gap-4 w-full lg:w-auto z-10 text-xs text-slate-300 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-700/80 pt-6 lg:pt-0 lg:pl-8">
          <div>
            <span className="text-slate-400 font-bold uppercase block mb-1 flex items-center gap-1">
              <Sun className="w-3.5 h-3.5 text-amber-400" /> Rooftop Solar PV
            </span>
            <p className="text-2xl font-black text-white">42.4 <span className="text-sm font-semibold text-slate-400">kW Active</span></p>
            <span className="text-[11px] text-teal-400 font-medium block mt-1">4 Arrays Fully Aligned</span>
          </div>

          <div>
            <span className="text-slate-400 font-bold uppercase block mb-1 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-cyan-400" /> LED Grid Balancing
            </span>
            <p className="text-2xl font-black text-white">94.2 <span className="text-sm font-semibold text-slate-400">% Eff</span></p>
            <span className="text-[11px] text-teal-400 font-medium block mt-1">Dark Photoperiod Saved</span>
          </div>
        </div>
      </div>

      {/* Main Analysis Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Radar Comparison Chart */}
        <div className="lg:col-span-6 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col h-[450px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-base text-slate-800 tracking-tight">Metropolitan Pillar Analysis</h4>
              <p className="text-xs text-slate-500 font-medium">Comparison against standard conventional farming indices</p>
            </div>
            <span className="p-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200">
              Live Chart
            </span>
          </div>
          <div className="flex-1 w-full relative">
            <Radar data={getSustainabilityRadarData()} options={radarOptions} />
          </div>
        </div>

        {/* Breakdown Checklists */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          
          {/* Carbon Sequestration Card */}
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Carbon Sequestration</span>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">{carbonFootprintSaved} <span className="text-base font-semibold text-slate-500">kg CO2e</span></h3>
              <p className="text-xs text-slate-500 font-medium">Verified by automated urban biomass density calculations</p>
            </div>
            <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl border border-teal-200 shrink-0">
              <Leaf className="w-8 h-8" />
            </div>
          </div>

          {/* Pillars List */}
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex-1 space-y-4">
            <h4 className="font-bold text-base text-slate-800 tracking-tight mb-2">Active Decarbonization Safeguards</h4>
            
            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-800">100% Zero-Emission Hydroponic Pumping</p>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Water pressurization powered entirely by direct rooftop solar DC bus lines during peak sunshine hours.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-800">Vertical Space Optimization</p>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Prevents urban sprawl while naturally maintaining 10x higher crop density per square meter.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-800">Smart Battery Backup Balancing</p>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Automated routing of surplus daytime battery energy to night-time vertical farm LED photoperiods.</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Droplets, CloudRain, Thermometer, Calendar, Clock, Play, AlertCircle, RefreshCw, CheckCircle2, Building2 } from 'lucide-react';

export default function SmartIrrigation() {
  const { records, totalWaterUsage, showNotification, addActivity, setCurrentPage } = useApp();
  
  // Local state for interactive valve overrides
  const [activeValves, setActiveValves] = useState({});
  const [isCalibrating, setIsCalibrating] = useState(false);

  const toggleValve = (recId, cropName) => {
    const nextState = !activeValves[recId];
    setActiveValves(prev => ({ ...prev, [recId]: nextState }));
    
    if (nextState) {
      showNotification(`Manual irrigation valve opened for ${cropName}. Pulse active for 30 minutes.`, 'info');
      addActivity('Smart Irrigation Planner', `Manual valve OPEN override executed for ${cropName}.`);
    } else {
      showNotification(`Irrigation valve closed for ${cropName}. Reverted to AI automated scheduling.`);
      addActivity('Smart Irrigation Planner', `Manual valve CLOSED for ${cropName}. AI control active.`);
    }
  };

  const handleCalibrateSensors = () => {
    setIsCalibrating(true);
    showNotification('Recalibrating vertical hydroponic flow meters & rooftop moisture sensors...', 'info');
    setTimeout(() => {
      setIsCalibrating(false);
      showNotification('All active urban farm moisture sensors successfully calibrated.');
      addActivity('Smart Irrigation Planner', 'Full autonomous calibration performed on all water pulse valves.');
    }, 1000);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 uppercase tracking-wider mb-2">
            <Droplets className="w-4 h-4" />
            <span>Smart City Water Conservation Hub</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Smart Irrigation Planner</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Autonomous scheduling driven by real-time rooftop evapotranspiration telemetry, vertical farm microclimates, and hydroponic flow rates. Monitor active pulse valves and manual override statuses.
          </p>
        </div>

        <button 
          onClick={handleCalibrateSensors}
          disabled={isCalibrating}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-cyan-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isCalibrating ? 'animate-spin' : ''}`} />
          <span>{isCalibrating ? 'Calibrating Sensors...' : 'Calibrate Hydro-Sensors'}</span>
        </button>
      </div>

      {/* Summary Highlight Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Monthly Projected Allocation</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{totalWaterUsage} <span className="text-base font-semibold text-slate-500">Liters</span></h3>
          </div>
          <div className="p-4 bg-cyan-50 text-cyan-600 rounded-2xl border border-cyan-200">
            <Droplets className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">AI Automated Savings</span>
            <h3 className="text-3xl font-black text-emerald-600 tracking-tight">{records.length === 0 ? '0%' : '-35%'} <span className="text-base font-semibold text-slate-500">vs Base</span></h3>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-200">
            <CheckCircle2 className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Impending Natural Rainfall</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">12 <span className="text-base font-semibold text-slate-500">mm in 48h</span></h3>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl border border-blue-200">
            <CloudRain className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Active Crop Valve Controllers Table */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-base text-slate-800 tracking-tight">Active Urban Farm Hydro-Valves &amp; Telemetry</h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Click any valve controller to toggle manual override or let AI manage pulse width modulation</p>
          </div>
          <span className="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-xl text-xs font-bold border border-cyan-200">
            {records.length} Active Hydro-Valves
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/80">
                <th className="py-3 px-6">Crop Assignment</th>
                <th className="py-3 px-6">Urban Farm Type</th>
                <th className="py-3 px-6">Irrigation System</th>
                <th className="py-3 px-6">Medium Moisture</th>
                <th className="py-3 px-6">AI Next Scheduled Pulse</th>
                <th className="py-3 px-6 text-right">Manual Valve Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-sm font-medium text-slate-700">
              {records.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 px-6 text-center text-slate-500">
                    <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h4 className="text-lg font-bold text-slate-700">No Urban Hydro-Valves Monitored</h4>
                    <p className="text-xs mt-1 mb-4">Add your first urban farm record to register physical valve controllers and view evapotranspiration telemetry.</p>
                    <button 
                      onClick={() => setCurrentPage('urban-farm-records')}
                      className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-bold text-xs shadow-md shadow-cyan-600/20 transition-all"
                    >
                      Add Urban Farm Record
                    </button>
                  </td>
                </tr>
              ) : (
                records.map((rec) => {
                  const isValveOpen = activeValves[rec.id] || false;
                  const moistureLevel = isValveOpen ? 88 : rec.temperature > 25 ? 45 : 72;

                  return (
                    <tr key={rec.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-bold text-slate-800 text-base leading-tight">{rec.cropName}</p>
                        <p className="text-xs text-slate-500 font-medium">{rec.location} ({rec.farmSize} sq.m)</p>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 capitalize inline-block">
                          {rec.urbanFarmType}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-700">
                        {rec.irrigationMethod}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${
                            moistureLevel < 50 ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            {moistureLevel}% {moistureLevel < 50 ? 'Low' : 'Optimal'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-600 font-semibold">
                        {isValveOpen ? (
                          <span className="text-cyan-600 font-bold animate-pulse">Running (Manual Override)</span>
                        ) : moistureLevel < 50 ? (
                          <span>04:00 AM (Immediate Priority)</span>
                        ) : (
                          <span>05:30 AM (Regular Auto Pulse)</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => toggleValve(rec.id, rec.cropName)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                            isValveOpen 
                              ? 'bg-cyan-600 text-white border-cyan-600 shadow-md shadow-cyan-600/30' 
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                          }`}
                        >
                          {isValveOpen ? 'Close Valve (AI Control)' : 'Open Valve (Manual)'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

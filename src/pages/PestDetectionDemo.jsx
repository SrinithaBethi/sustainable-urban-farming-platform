import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bug, ShieldAlert, Cpu, RefreshCw, CheckCircle2, Crosshair, AlertOctagon, Building2 } from 'lucide-react';

export default function PestDetectionDemo() {
  const { records, showNotification, addActivity } = useApp();
  
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanTime, setLastScanTime] = useState('Just Now (Continuous Mode)');

  // Rich pest anomaly database representing deep learning CV matches in urban biomes
  const initialAnomalies = [
    {
      id: 'pest-1',
      targetCrop: 'Hydroponic Bibb Lettuce',
      location: 'Building 4B Rooftop',
      pestType: 'Two-Spotted Spider Mite',
      threatLevel: 'High Threat',
      threatColor: 'bg-rose-100 text-rose-800 border-rose-300',
      matchConfidence: '96.4%',
      damageEstimate: '4.5% Webbing',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      mitigationAction: 'Increase hydroponic ambient misting frequency to disrupt mite webbing. Apply localized neem oil extract.'
    },
    {
      id: 'pest-2',
      targetCrop: 'High-Density Urban Basil',
      location: 'Downtown Metropolis - Sector 4',
      pestType: 'Greenhouse Whitefly',
      threatLevel: 'Moderate Threat',
      threatColor: 'bg-amber-100 text-amber-800 border-amber-300',
      matchConfidence: '89.2%',
      damageEstimate: '1.8% Chlorosis',
      image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&q=80&w=400',
      mitigationAction: 'Deploy Encarsia formosa natural parasitic wasp populations across vertical farm racks.'
    },
    {
      id: 'pest-3',
      targetCrop: 'Dwarf Vertical Strawberries',
      location: 'Queens Metro Sector',
      pestType: 'Melon Aphid',
      threatLevel: 'Low Threat',
      threatColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      matchConfidence: '92.1%',
      damageEstimate: '< 0.5% Curling',
      image: 'https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=400',
      mitigationAction: 'Monitor high humidity zones. Apply insecticidal soap spray to underside of vertical strawberry foliage.'
    }
  ];

  const [anomalies, setAnomalies] = useState(initialAnomalies);

  const handleRunOpticalScan = () => {
    setIsScanning(true);
    showNotification('Initializing autonomous multi-spectral computer vision scan across vertical racks...', 'info');
    setTimeout(() => {
      setIsScanning(false);
      setLastScanTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      showNotification('Computer vision scan complete. 3 urban anomalies categorized successfully.');
      addActivity('Pest Detection Demo', 'Autonomous optical sensor array executed full multi-spectral anomaly scan.');
    }, 1200);
  };

  const handleResolveAnomaly = (id, pestType) => {
    setAnomalies(prev => prev.filter(item => item.id !== id));
    showNotification(`Mitigation protocol dispatched for ${pestType}. Anomaly marked as resolved.`);
    addActivity('Pest Detection Demo', `Resolved urban pest threat: ${pestType}. Biological countermeasure active.`);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase tracking-wider mb-2">
            <Bug className="w-4 h-4" />
            <span>Autonomous Optical Surveillance</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Pest Detection Demo</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Leveraging high-resolution RGB and thermal cameras to identify localized pest populations, whitefly clusters, and stress patterns across vertical farm racks before extensive damage occurs.
          </p>
        </div>

        <button 
          onClick={handleRunOpticalScan}
          disabled={isScanning}
          className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Optical Patrol Active...' : 'Dispatch Optical CV Scan'}</span>
        </button>
      </div>

      {/* Real-time Status Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="p-3 bg-rose-500/20 text-rose-400 rounded-2xl border border-rose-500/30">
            <Crosshair className="w-6 h-6 animate-pulse" />
          </span>
          <div>
            <p className="text-xs font-bold text-rose-400 uppercase tracking-wider">Detection Status</p>
            <h4 className="text-base font-bold text-white tracking-tight">Active Deep Learning Yolo-V8 Model</h4>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-300 w-full sm:w-auto justify-end">
          <span>Scan Interval: <strong className="text-white">Every 6 Hours</strong></span>
          <span>•</span>
          <span>Last Patrol: <strong className="text-teal-400">{lastScanTime}</strong></span>
        </div>
      </div>

      {/* Anomalies Grid */}
      <div className="space-y-6">
        {anomalies.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-12 text-center text-slate-500">
            <CheckCircle2 className="w-16 h-16 text-teal-500 mx-auto mb-4 animate-bounce" />
            <h4 className="text-xl font-bold text-slate-800 tracking-tight">Zero Pest Anomalies Detected</h4>
            <p className="text-sm mt-1 max-w-md mx-auto">All active vertical racks and rooftop biomes are currently cleared of major pest clusters. Autonomous surveillance remains in background patrol mode.</p>
            <button 
              onClick={() => setAnomalies(initialAnomalies)}
              className="mt-6 px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
            >
              Reset Simulation Anomalies
            </button>
          </div>
        ) : (
          anomalies.map((item) => (
            <div key={item.id} className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>

              {/* Anomaly Image & Identifiers */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full lg:w-auto">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 shadow-inner relative">
                  <img src={item.image} alt={item.pestType} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-rose-500/10 pointer-events-none"></div>
                </div>

                <div className="space-y-2">
                  <span className={`px-3 py-1 rounded-xl text-xs font-bold border inline-block ${item.threatColor}`}>
                    {item.threatLevel}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-tight">{item.pestType}</h3>
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-2">
                    <strong className="text-slate-700 font-bold">{item.targetCrop}</strong>
                    <span>•</span>
                    <span>{item.location}</span>
                  </p>
                </div>
              </div>

              {/* Model Diagnostics */}
              <div className="grid grid-cols-2 gap-4 w-full sm:w-auto text-xs text-slate-600 shrink-0">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 min-w-[140px]">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider block mb-1">Model Match Confidence</span>
                  <p className="text-lg font-black text-slate-800">{item.matchConfidence}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 min-w-[140px]">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider block mb-1">Damage Estimate</span>
                  <p className="text-lg font-black text-rose-600">{item.damageEstimate}</p>
                </div>
              </div>

              {/* Mitigation Protocol */}
              <div className="flex-1 w-full lg:w-auto bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  <strong className="text-slate-400 text-[11px] uppercase block mb-1">AI Mitigation Prescription:</strong>
                  {item.mitigationAction}
                </p>
              </div>

              {/* Trigger Mitigation Button */}
              <div className="w-full lg:w-auto flex justify-end shrink-0 pt-4 lg:pt-0 border-t border-slate-100 lg:border-t-0">
                <button
                  onClick={() => handleResolveAnomaly(item.id, item.pestType)}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-teal-600 text-white px-6 py-3 rounded-xl font-bold shadow-sm transition-all transform hover:-translate-y-0.5 text-xs flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Dispatch Countermeasure</span>
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}

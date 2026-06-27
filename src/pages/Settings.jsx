import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings as SettingsIcon, Bell, Cpu, Globe, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Settings() {
  const { settings, updateSettings, showNotification } = useApp();
  
  const [activeTab, setActiveTab] = useState('notifications');

  // Local mirror state for immediate input interaction
  const [notifState, setNotifState] = useState(settings.notifications);
  const [autoState, setAutoState] = useState(settings.automation);
  const [sysState, setSysState] = useState(settings.system);

  const handleSaveSection = (section, values) => {
    updateSettings(section, values);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
            <SettingsIcon className="w-4 h-4 text-teal-600 animate-spin" />
            <span>Core Architecture Parameters</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Platform Configurations</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Configure automated drone patrol rules, AI fertilizer triggers, alert channels, and core regional formatting preferences for your city biomes.
          </p>
        </div>

        <div className="p-4 bg-slate-100 border border-slate-200 rounded-2xl flex items-center gap-3.5 shrink-0">
          <div className="p-2 bg-slate-800 text-white rounded-xl shadow-sm">
            <ShieldCheck className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Storage Protocol</p>
            <p className="text-sm font-black text-slate-800">HTML5 Local Persistence</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-2 shadow-sm flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'notifications' 
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30' 
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notification Routing</span>
        </button>

        <button
          onClick={() => setActiveTab('automation')}
          className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'automation' 
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30' 
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>AI Automation Engine</span>
        </button>

        <button
          onClick={() => setActiveTab('system')}
          className={`flex-1 min-w-[150px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'system' 
              ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' 
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>System &amp; Local Units</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm">
        
        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h4 className="font-bold text-base text-slate-800 tracking-tight">System Alert Channels &amp; Protocols</h4>
              <p className="text-xs text-slate-500 mt-0.5">Define which metropolitan thresholds dispatch high-priority notifications</p>
            </div>

            <div className="space-y-4 max-w-2xl">
              {[
                { key: 'emailAlerts', label: 'Work Email Notification Telemetry', desc: 'Receive daily summary logs of vertical farm evapotranspiration and medium moisture averages directly to your authorized inbox.' },
                { key: 'smsAlerts', label: 'SMS / Cellular Gateway Alerts', desc: 'Direct text dispatches for urgent events such as hydroponic line depressurization or extreme rooftop heat spikes.' },
                { key: 'pestWarning', label: 'Immediate Optical CV Pest Warnings', desc: 'Priority push alerts whenever the YOLO-V8 computer vision model identifies high-threat whitefly or mite clusters.' },
                { key: 'waterLevelLow', label: 'Reservoir Depletion Warnings', desc: 'Trigger automated priority notifications if any active rooftop water tank falls below 40% capacity.' },
                { key: 'weeklyReports', label: 'Automated ISO PDF Generation Audits', desc: 'Compile weekly comprehensive urban agritech reports and archive them directly to the compliance ledger.' }
              ].map((item) => (
                <label key={item.key} className="flex items-start justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-slate-100/60 transition-colors">
                  <div className="pr-4">
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={notifState[item.key]}
                    onChange={(e) => {
                      const updated = { ...notifState, [item.key]: e.target.checked };
                      setNotifState(updated);
                      handleSaveSection('notifications', updated);
                    }}
                    className="w-5 h-5 accent-teal-600 rounded-lg cursor-pointer mt-1 shrink-0"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Automation Tab */}
        {activeTab === 'automation' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h4 className="font-bold text-base text-slate-800 tracking-tight">AI Automation Engine &amp; Active Dispatch</h4>
              <p className="text-xs text-slate-500 mt-0.5">Allow neural networks to autonomously manage physical field valves and drone patrols</p>
            </div>

            <div className="space-y-4 max-w-2xl">
              {[
                { key: 'autoIrrigation', label: 'Autonomous Smart Valve Irrigation', desc: 'Allow the Smart Irrigation Planner to automatically open and close physical hydro-valves based on real-time medium moisture sensors.' },
                { key: 'smartFertilizerDosage', label: 'Automated Fertigation Nutrient Injection', desc: 'Inject custom biological NPK blends directly into hydroponic pipe cascades during scheduled recirculation.' },
                { key: 'dronePatrols', label: 'Continuous Optical Surveillance Loops', desc: 'Dispatch automated quadcopters every 6 hours for multi-spectral thermal and RGB computer vision mapping.' },
                { key: 'saveSurplusSolar', label: 'Intelligent Micro-Grid Load Balancing', desc: 'Automatically route excess rooftop solar PV energy generated during peak hours into vertical farm LED battery banks.' }
              ].map((item) => (
                <label key={item.key} className="flex items-start justify-between p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100 cursor-pointer hover:bg-cyan-50 transition-colors">
                  <div className="pr-4">
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={autoState[item.key]}
                    onChange={(e) => {
                      const updated = { ...autoState, [item.key]: e.target.checked };
                      setAutoState(updated);
                      handleSaveSection('automation', updated);
                    }}
                    className="w-5 h-5 accent-cyan-600 rounded-lg cursor-pointer mt-1 shrink-0"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* System Tab */}
        {activeTab === 'system' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h4 className="font-bold text-base text-slate-800 tracking-tight">System Global Settings &amp; Units</h4>
              <p className="text-xs text-slate-500 mt-0.5">Format environmental parameters and currency representations</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSaveSection('system', sysState); }} className="space-y-6 max-w-lg text-sm font-medium text-slate-700">
              
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Temperature Unit Display</label>
                <select
                  value={sysState.temperatureUnit}
                  onChange={e => setSysState({...sysState, temperatureUnit: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 outline-none transition-all text-slate-800 font-semibold"
                >
                  <option value="Celsius">Celsius (°C)</option>
                  <option value="Fahrenheit">Fahrenheit (°F)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Enterprise Preferred Currency</label>
                <select
                  value={sysState.preferredCurrency}
                  onChange={e => setSysState({...sysState, preferredCurrency: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 outline-none transition-all text-slate-800 font-semibold"
                >
                  <option value="USD ($)">United States Dollar - USD ($)</option>
                  <option value="EUR (€)">Euro - EUR (€)</option>
                  <option value="GBP (£)">British Pound - GBP (£)</option>
                  <option value="JPY (¥)">Japanese Yen - JPY (¥)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Telemetry Polling Interval (Seconds)</label>
                <input 
                  type="number" 
                  min="5"
                  max="300"
                  value={sysState.refreshInterval}
                  onChange={e => setSysState({...sysState, refreshInterval: Number(e.target.value)})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 outline-none transition-all text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Core Platform Language</label>
                <select
                  value={sysState.language}
                  onChange={e => setSysState({...sysState, language: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 outline-none transition-all text-slate-800 font-semibold"
                >
                  <option value="English">English (US)</option>
                  <option value="Spanish">Spanish (ES)</option>
                  <option value="French">French (FR)</option>
                  <option value="German">German (DE)</option>
                  <option value="Japanese">Japanese (JP)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <button 
                  type="submit" 
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3.5 rounded-2xl font-bold shadow-md flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal-400" />
                  <span>Save System Parameters</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

    </div>
  );
}

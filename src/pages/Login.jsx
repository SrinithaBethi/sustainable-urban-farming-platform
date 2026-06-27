import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Lock, Mail, ArrowRight, CheckCircle2, Shield } from 'lucide-react';

export default function Login() {
  const { login } = useApp();
  const [email, setEmail] = useState('admin@urbanfarm.com');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login(email, password);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 relative overflow-hidden font-sans">
      {/* Background decoration & glowing elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto px-4 py-12 flex flex-col lg:flex-row items-center gap-12 z-10">
        
        {/* Left Branding and Presentation Column */}
        <div className="flex-1 text-center lg:text-left text-white px-4 lg:px-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Building2 className="w-4 h-4 animate-pulse" />
            <span>Sustainable AI-Based Urban Farming Management Platform</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight mb-6">
            Intelligent Urban Farming for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-300">Sustainable City Future</span>
          </h1>

          <p className="text-slate-300 text-base lg:text-lg max-w-xl leading-relaxed mb-8">
            Empowering modern metropolitan farming enterprises with state-of-the-art vertical hydroponics tracking, rooftop garden AI decision support, smart irrigation planners, and city-based decarbonization telemetry.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0 text-left text-sm text-slate-300">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/80 backdrop-blur-md">
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="font-medium">Rooftop &amp; Vertical Farm Telemetry</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/80 backdrop-blur-md">
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="font-medium">Hydroponic Nutrient AI Copilot</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/80 backdrop-blur-md">
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="font-medium">Interactive 3D Urban Biome Viewport</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/80 backdrop-blur-md">
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="font-medium">Automated PDF Executive Auditing</span>
            </div>
          </div>
        </div>

        {/* Right Glassmorphism Login Card */}
        <div className="w-full max-w-md lg:w-96 shrink-0">
          <div className="glass-card-dark rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 rounded-bl-full pointer-events-none"></div>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-tr from-teal-600 to-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-teal-500/30 mb-4 transform hover:scale-105 transition-transform">
                <Building2 className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Access City Portal</h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">Use default authorized demo credentials or enter your own</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Work Email Address</label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-3.5 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900/80 focus:bg-slate-900 text-white pl-12 pr-4 py-3 rounded-2xl text-sm border border-slate-700 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all placeholder:text-slate-500 font-medium"
                    placeholder="admin@urbanfarm.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Secure Passcode</label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-3.5 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/80 focus:bg-slate-900 text-white pl-12 pr-4 py-3 rounded-2xl text-sm border border-slate-700 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all placeholder:text-slate-500 font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-400 flex items-center gap-3">
                <Shield className="w-5 h-5 text-teal-500 shrink-0" />
                <span className="leading-tight">Local Demo Authorization. External OAuth &amp; Manus logins disabled.</span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white py-3.5 px-4 rounded-2xl font-semibold shadow-xl shadow-teal-600/30 flex items-center justify-center gap-2 transition-all duration-200 transform hover:translate-y-[-2px] active:translate-y-[0px]"
              >
                <span>{isLoading ? 'Authenticating City Network...' : 'Authorize Login & Enter'}</span>
                {!isLoading && <ArrowRight className="w-5 h-5" />}
              </button>
            </form>

            <div className="mt-8 text-center border-t border-slate-800 pt-6">
              <p className="text-[11px] text-slate-500 font-medium">
                Sustainable AI-Based Urban Farming Management Platform
                <br />
                Created with React, Vite &amp; Three.js
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function StatCard({ title, value, icon: Icon, colorClass = "text-emerald-500", subtitle, trend }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110"></div>
      
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-slate-500 tracking-wide uppercase">{title}</span>
        <div className={`p-3 rounded-xl bg-slate-100/80 border border-slate-200 group-hover:bg-teal-50 transition-colors ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
        {trend && (
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trend.startsWith('+') || trend.includes('Optimal') || trend.includes('Low') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-slate-500 mt-2 flex items-center gap-1 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
}

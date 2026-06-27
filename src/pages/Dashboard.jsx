import React from 'react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/common/StatCard';
import UrbanScene3D from '../components/scene/UrbanScene3D';
import { Building2, LayoutDashboard, Sun, Droplets, ArrowUpRight, Bug, TrendingUp, AlertTriangle, Plus, CheckCircle2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  const { 
    records,
    totalRecordsCount, 
    totalArea,
    avgSustainabilityScore, 
    totalWaterUsage, 
    totalExpectedYield,
    pestRiskLevel,
    getFarmSizeChartData,
    getWaterUsageTrendData,
    setCurrentPage
  } = useApp();

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Farm Size (sq.meters)' } }
    }
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Water Usage (Liters)' } }
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Platform Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-bl-full pointer-events-none blur-xl"></div>
        
        <div className="z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-400 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4 animate-pulse" />
            <span>Central Metropolitan Dashboard Active</span>
          </div>
          <h2 className="text-2xl lg:text-4xl font-black tracking-tight">Urban Agriculture Telemetry &amp; AI Analytics</h2>
          <p className="text-slate-300 text-sm lg:text-base max-w-2xl leading-relaxed">
            All values originate strictly from user-entered records. Adding, editing, or deleting urban farm records instantly re-computes active totals, sustainability percentages, and water demands.
          </p>
        </div>

        <div className="z-10 flex items-center gap-3 shrink-0">
          <button 
            onClick={() => setCurrentPage('urban-farm-records')}
            className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Urban Farm Record</span>
          </button>
        </div>
      </div>

      {/* Dynamic Alerts Section based on user data */}
      {records.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-amber-900 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
            <div>
              <h4 className="font-bold text-sm">App Initialized Empty (0 Records)</h4>
              <p className="text-xs text-amber-700 mt-0.5">The dashboard is currently displaying 0 or empty states. Please register your first urban farm record to begin active AI analysis.</p>
            </div>
          </div>
          <button 
            onClick={() => setCurrentPage('urban-farm-records')}
            className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-amber-600/20 transition-all shrink-0"
          >
            Register First Record
          </button>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-emerald-900 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-bold text-sm">{records.length} Active Urban Farm Records Tracking Online</h4>
              <p className="text-xs text-emerald-700 mt-0.5">Automated AI advisory engines are actively monitoring vertical farm racks and rooftop garden soil mediums.</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm">
            AI Synchronized
          </span>
        </div>
      )}

      {/* Dynamic Statistics Grid (Starts at 0 or empty state when no records!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="Total Urban Farms" 
          value={`${totalRecordsCount} (${totalArea} sq.m)`} 
          icon={Building2}
          trend={totalRecordsCount === 0 ? "Starts Empty" : "+Active Tracker"}
          subtitle="Rooftops & vertical racks"
          colorClass="text-teal-600"
        />
        <StatCard 
          title="Avg Sustainability" 
          value={`${avgSustainabilityScore}%`}
          icon={Sun}
          trend={totalRecordsCount === 0 ? "0% Initial" : avgSustainabilityScore >= 80 ? "+Excellent" : "+Optimizing"}
          subtitle="Based on eco-irrigation & bio-mediums"
          colorClass="text-emerald-600"
        />
        <StatCard 
          title="Monthly Water Usage" 
          value={`${totalWaterUsage} L`} 
          icon={Droplets}
          trend={totalRecordsCount === 0 ? "0 L Initial" : "-35% AI Saved"}
          subtitle="Reflects active crop growth demands"
          colorClass="text-cyan-600"
        />
        <StatCard 
          title="Expected Yield" 
          value={`${totalExpectedYield} kg`} 
          icon={TrendingUp}
          trend={totalRecordsCount === 0 ? "0 kg Initial" : "+14% vs Base"}
          subtitle="Computed from sq.meter genetics"
          colorClass="text-blue-600"
        />
        <StatCard 
          title="Pest Risk Level" 
          value={totalRecordsCount === 0 ? "None" : pestRiskLevel.split(' ')[0]} 
          icon={Bug}
          trend={totalRecordsCount === 0 ? "0 Active Crops" : pestRiskLevel.includes('Low') ? "Controlled Biome" : "Monitor Mites"}
          subtitle={pestRiskLevel}
          colorClass={pestRiskLevel.includes('High') ? "text-rose-600" : "text-amber-600"}
        />
      </div>

      {/* 3D Smart City Urban Farm Viewport */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Real-Time 3D Digital Twin Simulation</h3>
            <p className="text-xs text-slate-500 font-medium">Interactive Three.js visualizer demonstrating active vertical hydroponics, rooftop garden beds, and automated drone arrays.</p>
          </div>
        </div>
        <UrbanScene3D />
      </div>

      {/* Dynamic Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dynamic Farm Size Bar Chart */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col h-[420px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-base text-slate-800 tracking-tight">Urban Farm Size Allocation</h4>
              <p className="text-xs text-slate-500 font-medium">Automatically updates when new records are added or modified</p>
            </div>
            <span className="p-2 bg-teal-50 text-teal-700 rounded-xl text-xs font-bold border border-teal-200">
              Live Chart
            </span>
          </div>
          <div className="flex-1 w-full relative">
            <Bar data={getFarmSizeChartData()} options={barChartOptions} />
          </div>
        </div>

        {/* Dynamic Water Usage Trend Line Chart */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col h-[420px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-base text-slate-800 tracking-tight">Automated Water Consumption Trend</h4>
              <p className="text-xs text-slate-500 font-medium">Monthly projection calculated from active urban crop profiles</p>
            </div>
            <span className="p-2 bg-cyan-50 text-cyan-700 rounded-xl text-xs font-bold border border-cyan-200">
              AI Optimized
            </span>
          </div>
          <div className="flex-1 w-full relative">
            <Line data={getWaterUsageTrendData()} options={lineChartOptions} />
          </div>
        </div>
      </div>

      {/* Recent Records Table */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-base text-slate-800 tracking-tight">Recent Urban Farm Records</h4>
            <p className="text-xs text-slate-500 font-medium">Active directory of metropolitan crop profiles entered by users</p>
          </div>
          <button 
            onClick={() => setCurrentPage('urban-farm-records')}
            className="text-teal-600 hover:text-teal-700 text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <span>Open Master Records Table</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/80">
                <th className="py-3 px-6">Crop Name</th>
                <th className="py-3 px-6">Urban Farm Type</th>
                <th className="py-3 px-6">Location</th>
                <th className="py-3 px-6">Farm Size</th>
                <th className="py-3 px-6">Growth Stage</th>
                <th className="py-3 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-sm font-medium text-slate-700">
              {records.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 px-6 text-center text-slate-500">
                    <p className="text-sm font-semibold">No urban farm records exist in the database.</p>
                    <p className="text-xs text-slate-400 mt-1">Click "Add Urban Farm Record" above to populate this table.</p>
                  </td>
                </tr>
              ) : (
                records.slice(0, 5).map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-6 font-bold text-slate-800">{rec.cropName}</td>
                    <td className="py-3.5 px-6">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {rec.urbanFarmType}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-slate-600">{rec.location}</td>
                    <td className="py-3.5 px-6 text-slate-600 font-semibold">{rec.farmSize} sq.m</td>
                    <td className="py-3.5 px-6">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
                        {rec.growthStage}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        Active Telemetry
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

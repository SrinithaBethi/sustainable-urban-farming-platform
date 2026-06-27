import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, UserPlus, Users, Building2, Database, Activity, Trash2, Shield, RefreshCw, FileText, Sun } from 'lucide-react';

export default function AdminDashboard() {
  const { 
    users, 
    addUser, 
    deleteUser, 
    totalRecordsCount, 
    reportsCount,
    avgSustainabilityScore,
    activities, 
    showNotification 
  } = useApp();

  // State for Add User Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUserForm, setNewUserForm] = useState({
    name: '',
    role: 'Rooftop Hydroponics Lead',
    email: ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newUserForm.name || !newUserForm.email) {
      showNotification('Please provide a valid staff name and email address.', 'warning');
      return;
    }
    addUser(newUserForm);
    setIsModalOpen(false);
    setNewUserForm({
      name: '',
      role: 'Rooftop Hydroponics Lead',
      email: ''
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Top-Level System Administration</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Enterprise Admin Dashboard</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Central authorization control panel. Monitor active staff credentials, oversee total urban farm records, reports generated, average sustainability scores, and review real-time global event telemetry.
          </p>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-bold shadow-sm flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm shrink-0"
        >
          <UserPlus className="w-5 h-5 text-teal-400" />
          <span>Onboard New Urban Staff</span>
        </button>
      </div>

      {/* Admin Quick Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Total Authorized Users</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{users.length} <span className="text-base font-semibold text-slate-500">Active</span></h3>
          </div>
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-200">
            <Users className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Total Urban Farm Records</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{totalRecordsCount} <span className="text-base font-semibold text-slate-500">Records</span></h3>
          </div>
          <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl border border-teal-200">
            <Database className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Reports Generated</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{reportsCount} <span className="text-base font-semibold text-slate-500">jsPDF</span></h3>
          </div>
          <div className="p-4 bg-cyan-50 text-cyan-600 rounded-2xl border border-cyan-200">
            <FileText className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Average System Score</span>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">{avgSustainabilityScore}% <span className="text-base font-semibold text-slate-500">Sust</span></h3>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-200">
            <Sun className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Main Grid: Staff Management & Full Telemetry Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Users Table */}
        <div className="lg:col-span-7 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            <div className="px-6 py-5 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-base text-slate-800 tracking-tight">Staff &amp; Personnel Authorization</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Assigned roles and cryptographic gateway credentials</p>
              </div>
              <Shield className="w-5 h-5 text-indigo-600" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/80">
                    <th className="py-3 px-6">Personnel Info</th>
                    <th className="py-3 px-6">Assigned Role</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Revoke Access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 text-sm font-medium text-slate-700">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-bold text-slate-800 text-base leading-tight">{user.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 inline-block">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Revoke Gateway Authorization"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-xs text-slate-400 font-semibold text-center">
            Role-Based Access Control (RBAC) enforced across all platform APIs.
          </div>
        </div>

        {/* Global Recent Activities Telemetry Log */}
        <div className="lg:col-span-5 bg-slate-900 text-slate-300 rounded-2xl border border-slate-800 shadow-xl flex flex-col h-[560px]">
          <div className="px-6 py-5 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-base text-white tracking-tight flex items-center gap-2">
                <Activity className="w-5 h-5 text-teal-400" />
                <span>Global System Event Log</span>
              </h4>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Central stream of all platform actions &amp; AI tasks</p>
            </div>
            <span className="px-2.5 py-1 bg-teal-500/20 text-teal-400 rounded-lg text-xs font-bold border border-teal-500/30">
              Live Feed
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {activities.map((act) => (
              <div key={act.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-1.5 hover:bg-slate-800 transition-colors">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`px-2 py-0.5 rounded-md font-bold border ${
                    act.type.includes('Pest') 
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                      : act.type.includes('User') 
                      ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                      : act.type.includes('Sustainability')
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-700 text-slate-300 border-slate-600'
                  }`}>
                    {act.type}
                  </span>
                  <span className="text-slate-400 font-mono text-xs">{act.timestamp}</span>
                </div>
                <p className="text-xs text-slate-200 font-medium leading-relaxed">{act.message}</p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-950 border-t border-slate-800 text-center text-xs text-slate-400 font-semibold">
            Streaming via WebSockets • Secure Immutable Ledger
          </div>
        </div>

      </div>

      {/* Onboard Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden transition-all transform p-6 lg:p-8 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">Onboard New Urban Staff</h3>
                <p className="text-xs text-slate-500 mt-0.5">Assign management privileges and gateway authorization</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-sm font-medium text-slate-700">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Personnel Full Name</label>
                <input 
                  type="text" 
                  required
                  value={newUserForm.name}
                  onChange={e => setNewUserForm({...newUserForm, name: e.target.value})}
                  placeholder="e.g. Dr. Robert Vance"
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Work Email Address</label>
                <input 
                  type="email" 
                  required
                  value={newUserForm.email}
                  onChange={e => setNewUserForm({...newUserForm, email: e.target.value})}
                  placeholder="e.g. robert@urbanfarm.com"
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Assigned Management Role</label>
                <select
                  value={newUserForm.role}
                  onChange={e => setNewUserForm({...newUserForm, role: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                >
                  <option value="Chief Urban Farm Director">Chief Urban Farm Director</option>
                  <option value="Rooftop Hydroponics Lead">Rooftop Hydroponics Lead</option>
                  <option value="Vertical Farm AI Architect">Vertical Farm AI Architect</option>
                  <option value="Smart City Sustainability Controller">Smart City Sustainability Controller</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold transition-colors text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold shadow-md transition-all text-sm"
                >
                  Confirm Authorization
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

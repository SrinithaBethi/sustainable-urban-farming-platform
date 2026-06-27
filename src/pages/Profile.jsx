import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Building, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';

export default function Profile() {
  const { currentUser, updateUserProfile, showNotification } = useApp();
  
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name || '',
    title: currentUser.title || '',
    email: currentUser.email || '',
    phone: currentUser.phone || '',
    location: currentUser.location || '',
    department: currentUser.department || '',
    bio: currentUser.bio || ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    updateUserProfile(profileForm);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">
            <User className="w-4 h-4 text-teal-600" />
            <span>Personnel Authorization &amp; Details</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">User Profile Settings</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Update your enterprise biography, contact parameters, and metropolitan organizational alignment. Changes persist securely in real-time across the management header.
          </p>
        </div>

        <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-center gap-3.5 shrink-0">
          <div className="p-2 bg-teal-600 text-white rounded-xl shadow-md shadow-teal-600/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Security Level</p>
            <p className="text-sm font-black text-slate-800">Top Tier • Level 5</p>
          </div>
        </div>
      </div>

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Summary & Avatar */}
        <div className="lg:col-span-4 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm text-center flex flex-col items-center justify-between">
          <div className="space-y-4 w-full">
            <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-xl mx-auto relative group">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight leading-tight">{currentUser.name}</h3>
              <p className="text-sm text-teal-600 font-bold mt-1">{currentUser.title}</p>
            </div>

            <div className="space-y-3.5 text-left bg-slate-50 p-5 rounded-2xl border border-slate-100 text-xs text-slate-600 mt-6">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-700 truncate">{currentUser.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-700">{currentUser.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-700">{currentUser.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-700">{currentUser.department}</span>
              </div>
            </div>
          </div>

          <div className="w-full pt-6 mt-6 border-t border-slate-100 text-xs text-slate-400 font-medium">
            Active Enterprise Gateway Account since {currentUser.joinedYear}.
          </div>
        </div>

        {/* Right Column: Profile Edit Form */}
        <div className="lg:col-span-8 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h4 className="font-bold text-base text-slate-800 tracking-tight">Edit Authorized Profile Parameters</h4>
              <p className="text-xs text-slate-500 mt-0.5">Modify personal identifiers and biography information</p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6 text-sm font-medium text-slate-700">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Full Personnel Name</label>
                  <input 
                    type="text" 
                    required
                    value={profileForm.name}
                    onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Organizational Title</label>
                  <input 
                    type="text" 
                    required
                    value={profileForm.title}
                    onChange={e => setProfileForm({...profileForm, title: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Secure Contact Email</label>
                  <input 
                    type="email" 
                    required
                    value={profileForm.email}
                    onChange={e => setProfileForm({...profileForm, email: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Contact Phone Number</label>
                  <input 
                    type="text" 
                    required
                    value={profileForm.phone}
                    onChange={e => setProfileForm({...profileForm, phone: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Metropolitan Center Location</label>
                  <input 
                    type="text" 
                    required
                    value={profileForm.location}
                    onChange={e => setProfileForm({...profileForm, location: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Assigned Division</label>
                  <input 
                    type="text" 
                    required
                    value={profileForm.department}
                    onChange={e => setProfileForm({...profileForm, department: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Professional Biography &amp; Accreditations</label>
                <textarea 
                  rows="4"
                  value={profileForm.bio}
                  onChange={e => setProfileForm({...profileForm, bio: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white p-4 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-medium"
                ></textarea>
              </div>

              <div className="pt-4 flex items-center justify-end border-t border-slate-100">
                <button 
                  type="submit" 
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-teal-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Update &amp; Secure Profile</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}

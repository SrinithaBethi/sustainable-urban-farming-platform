import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Database, Search, Filter, Plus, Edit2, Trash2, Eye, Thermometer, Droplets, Calendar, FileText, CheckCircle2, Building2, Layers, CloudRain } from 'lucide-react';

export default function UrbanFarmRecords() {
  const { records, addRecord, updateRecord, deleteRecord, showNotification } = useApp();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  // Modal state (works for Add, Edit, and View)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit' | 'view'
  const [activeRecordId, setActiveRecordId] = useState(null);

  // Form state holding all 15 required parameters
  const [formData, setFormData] = useState({
    cropName: '',
    urbanFarmType: 'rooftop', // rooftop / balcony / vertical farm / hydroponic / greenhouse
    growingMethod: 'Organic Precision Drip',
    soilMediumType: 'Premium Coco Peat & Clay Pellets',
    farmSize: 50,
    location: '',
    temperature: 22,
    humidity: 65,
    rainfall: 15,
    waterUsage: 140,
    plantingDate: new Date().toISOString().substring(0, 10),
    growthStage: 'Vegetative',
    irrigationMethod: 'Automated Micro-Drip',
    fertilizer: 'Organic Bio-slurry & Liquid NPK 10-10-10',
    notes: ''
  });

  // Filtered records
  const filteredRecords = useMemo(() => {
    return records.filter(rec => {
      const matchesSearch = rec.cropName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            rec.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            rec.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'All' || rec.urbanFarmType.toLowerCase() === typeFilter.toLowerCase();
      return matchesSearch && matchesType;
    });
  }, [records, searchQuery, typeFilter]);

  const openAddModal = () => {
    setModalMode('add');
    setActiveRecordId(null);
    setFormData({
      cropName: '',
      urbanFarmType: 'rooftop',
      growingMethod: 'Organic Precision Drip',
      soilMediumType: 'Premium Coco Peat & Clay Pellets',
      farmSize: 50,
      location: '',
      temperature: 22,
      humidity: 65,
      rainfall: 15,
      waterUsage: 140,
      plantingDate: new Date().toISOString().substring(0, 10),
      growthStage: 'Vegetative',
      irrigationMethod: 'Automated Micro-Drip',
      fertilizer: 'Organic Bio-slurry & Liquid NPK 10-10-10',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (rec) => {
    setModalMode('edit');
    setActiveRecordId(rec.id);
    setFormData({
      cropName: rec.cropName || '',
      urbanFarmType: rec.urbanFarmType || 'rooftop',
      growingMethod: rec.growingMethod || '',
      soilMediumType: rec.soilMediumType || '',
      farmSize: Number(rec.farmSize) || 50,
      location: rec.location || '',
      temperature: Number(rec.temperature) || 22,
      humidity: Number(rec.humidity) || 65,
      rainfall: Number(rec.rainfall) || 15,
      waterUsage: Number(rec.waterUsage) || 140,
      plantingDate: rec.plantingDate || new Date().toISOString().substring(0, 10),
      growthStage: rec.growthStage || 'Vegetative',
      irrigationMethod: rec.irrigationMethod || 'Automated Micro-Drip',
      fertilizer: rec.fertilizer || '',
      notes: rec.notes || ''
    });
    setIsModalOpen(true);
  };

  const openViewModal = (rec) => {
    setModalMode('view');
    setActiveRecordId(rec.id);
    setFormData({
      cropName: rec.cropName || '',
      urbanFarmType: rec.urbanFarmType || 'rooftop',
      growingMethod: rec.growingMethod || '',
      soilMediumType: rec.soilMediumType || '',
      farmSize: Number(rec.farmSize) || 50,
      location: rec.location || '',
      temperature: Number(rec.temperature) || 22,
      humidity: Number(rec.humidity) || 65,
      rainfall: Number(rec.rainfall) || 15,
      waterUsage: Number(rec.waterUsage) || 140,
      plantingDate: rec.plantingDate || new Date().toISOString().substring(0, 10),
      growthStage: rec.growthStage || 'Vegetative',
      irrigationMethod: rec.irrigationMethod || 'Automated Micro-Drip',
      fertilizer: rec.fertilizer || '',
      notes: rec.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'view') {
      setIsModalOpen(false);
      return;
    }
    if (!formData.cropName || !formData.location) {
      showNotification('Please fill in the crop name and location fields.', 'warning');
      return;
    }

    if (modalMode === 'add') {
      addRecord(formData);
    } else {
      updateRecord(activeRecordId, formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">
            <Database className="w-4 h-4" />
            <span>Master Metropolitan Crop Database</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Urban Farm Records Directory</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Add, view, edit, delete, search, and filter records capturing all 15 strict metropolitan agronomical parameters. Every operation instantly updates the central dashboard totals and AI advisory engines.
          </p>
        </div>

        <button 
          onClick={openAddModal}
          className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>Add Urban Farm Record</span>
        </button>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-4 lg:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Bar */}
        <div className="w-full md:w-96 relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop name, location, or notes..."
            className="w-full bg-slate-100 focus:bg-white pl-12 pr-4 py-3 rounded-xl text-sm border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all placeholder:text-slate-400 font-semibold text-slate-800"
          />
        </div>

        {/* Urban Farm Type Filter */}
        <div className="w-full md:w-auto flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <Filter className="w-4 h-4 text-teal-600" /> Farm Type:
          </span>
          <div className="flex flex-wrap gap-2">
            {['All', 'rooftop', 'balcony', 'vertical farm', 'hydroponic', 'greenhouse'].map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border capitalize ${
                  typeFilter === type 
                    ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-600/30' 
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200/60'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Main Records Table / Cards List */}
      <div className="space-y-4">
        {filteredRecords.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-12 text-center text-slate-500">
            <Database className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-700">No Urban Farm Records Found</h4>
            <p className="text-xs mt-1 mb-4">The database starts empty. Register your first crop profile using the button below.</p>
            <button 
              onClick={openAddModal}
              className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white rounded-xl font-bold text-xs shadow-md shadow-teal-600/20 transition-all"
            >
              Add First Urban Farm Record
            </button>
          </div>
        ) : (
          filteredRecords.map((rec) => (
            <div key={rec.id} className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>

              {/* Record Identifiers */}
              <div className="space-y-2 max-w-sm">
                <div className="flex items-center gap-2">
                  <span className="p-2.5 bg-teal-50 text-teal-700 rounded-2xl border border-teal-200 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-teal-600" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-tight">{rec.cropName}</h3>
                    <p className="text-xs text-slate-500 font-medium">{rec.location}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 capitalize">
                    Type: {rec.urbanFarmType}
                  </span>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-200">
                    {rec.farmSize} sq.m
                  </span>
                  <span className="px-2.5 py-1 bg-cyan-50 text-cyan-700 rounded-lg text-xs font-bold border border-cyan-200">
                    Stage: {rec.growthStage}
                  </span>
                </div>
              </div>

              {/* Environmental Parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 w-full lg:w-auto text-xs text-slate-600">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-500" /> Temp / Hum
                  </span>
                  <p className="text-sm font-black text-slate-800">{rec.temperature}°C / {rec.humidity}%</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 mb-1">
                    <Droplets className="w-3.5 h-3.5 text-cyan-500" /> Water Usage
                  </span>
                  <p className="text-sm font-black text-slate-800">{rec.waterUsage} <span className="text-xs font-semibold text-slate-500">Liters</span></p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-500" /> Planting Date
                  </span>
                  <p className="text-sm font-black text-slate-800">{rec.plantingDate}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider flex items-center gap-1 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" /> Irrigation
                  </span>
                  <p className="text-sm font-black text-slate-800 truncate" title={rec.irrigationMethod}>{rec.irrigationMethod}</p>
                </div>
              </div>

              {/* Growing Method summary */}
              <div className="w-full lg:w-56 space-y-1 text-xs">
                <p className="font-semibold text-slate-700 truncate">
                  <strong className="text-slate-400 text-[11px] uppercase block">Medium Type</strong> 
                  {rec.soilMediumType}
                </p>
                {rec.notes && (
                  <p className="text-slate-500 text-[11px] line-clamp-2 italic pt-1 border-t border-slate-100">
                    "{rec.notes}"
                  </p>
                )}
              </div>

              {/* Actions Button Group (View, Edit, Delete) */}
              <div className="flex items-center gap-2 w-full lg:w-auto justify-end pt-2 lg:pt-0 border-t border-slate-100 lg:border-t-0">
                <button
                  onClick={() => openViewModal(rec)}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5 text-xs font-bold px-3.5"
                  title="View Full Parameters"
                >
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => openEditModal(rec)}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5 text-xs font-bold px-3.5"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => deleteRecord(rec.id)}
                  className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors flex items-center gap-1.5 text-xs font-bold px-3.5"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>

            </div>
          ))
        )}
      </div>

      {/* Add / Edit / View Record Modal (All 15 Fields) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl overflow-hidden transition-all transform p-6 lg:p-8 my-8 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800 tracking-tight capitalize">
                  {modalMode === 'add' ? 'Add New Urban Farm Record' : modalMode === 'edit' ? 'Edit Urban Farm Record' : 'View Urban Farm Parameters'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Capturing all 15 strict metropolitan agronomical variables</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5 text-sm font-medium text-slate-700">
              
              {/* Row 1: Name & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">1. Crop Name</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.cropName}
                    onChange={e => setFormData({...formData, cropName: e.target.value})}
                    placeholder="e.g. Hydroponic Bibb Lettuce, Vertical Kale"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">2. Urban Farm Type</label>
                  <select
                    disabled={modalMode === 'view'}
                    value={formData.urbanFarmType}
                    onChange={e => setFormData({...formData, urbanFarmType: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  >
                    <option value="rooftop">Rooftop Farm</option>
                    <option value="balcony">Balcony Planter</option>
                    <option value="vertical farm">Vertical Farm Racks</option>
                    <option value="hydroponic">Hydroponic Pipe Array</option>
                    <option value="greenhouse">Urban Greenhouse</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Growing Method & Soil/Medium Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">3. Growing Method</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.growingMethod}
                    onChange={e => setFormData({...formData, growingMethod: e.target.value})}
                    placeholder="e.g. Nutrient Film Technique (NFT), Deep Water Culture"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">4. Soil or Medium Type</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.soilMediumType}
                    onChange={e => setFormData({...formData, soilMediumType: e.target.value})}
                    placeholder="e.g. Rockwool Cubes, Coco Coir, Clay Pellets"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 3: Farm Size & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">5. Farm Size (sq.meters)</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    disabled={modalMode === 'view'}
                    value={formData.farmSize}
                    onChange={e => setFormData({...formData, farmSize: Number(e.target.value)})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">6. Metropolitan Location</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Building 4B Rooftop, Queens Metro Sector"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 4: Temp, Humidity, Rainfall, Water Usage */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">7. Temp (°C)</label>
                  <input 
                    type="number" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.temperature}
                    onChange={e => setFormData({...formData, temperature: Number(e.target.value)})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">8. Humidity (%)</label>
                  <input 
                    type="number" 
                    required
                    min="1" max="100"
                    disabled={modalMode === 'view'}
                    value={formData.humidity}
                    onChange={e => setFormData({...formData, humidity: Number(e.target.value)})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">9. Rainfall (mm)</label>
                  <input 
                    type="number" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.rainfall}
                    onChange={e => setFormData({...formData, rainfall: Number(e.target.value)})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">10. Water Use (L)</label>
                  <input 
                    type="number" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.waterUsage}
                    onChange={e => setFormData({...formData, waterUsage: Number(e.target.value)})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 5: Planting Date & Growth Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">11. Planting Date</label>
                  <input 
                    type="date" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.plantingDate}
                    onChange={e => setFormData({...formData, plantingDate: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">12. Growth Stage</label>
                  <select
                    disabled={modalMode === 'view'}
                    value={formData.growthStage}
                    onChange={e => setFormData({...formData, growthStage: e.target.value})}
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  >
                    <option value="Vegetative">Vegetative</option>
                    <option value="Flowering">Flowering</option>
                    <option value="Podding">Podding</option>
                    <option value="Maturity">Maturity</option>
                  </select>
                </div>
              </div>

              {/* Row 6: Irrigation Method & Fertilizer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">13. Irrigation Method</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.irrigationMethod}
                    onChange={e => setFormData({...formData, irrigationMethod: e.target.value})}
                    placeholder="e.g. Automated Micro-Drip, Flood &amp; Drain"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">14. Fertilizer / Nutrients</label>
                  <input 
                    type="text" 
                    required
                    disabled={modalMode === 'view'}
                    value={formData.fertilizer}
                    onChange={e => setFormData({...formData, fertilizer: e.target.value})}
                    placeholder="e.g. Organic Bio-slurry &amp; Liquid NPK 10-10-10"
                    className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 7: Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">15. Agronomy Notes</label>
                <textarea 
                  rows="3"
                  disabled={modalMode === 'view'}
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  placeholder="Insert custom notes regarding rooftop winds, artificial lighting load, or historical yields..."
                  className="w-full bg-slate-100 focus:bg-white p-4 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-medium disabled:bg-slate-50 disabled:text-slate-600"
                ></textarea>
              </div>

              {/* Submit / Close Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold transition-colors text-sm"
                >
                  {modalMode === 'view' ? 'Close Modal' : 'Cancel'}
                </button>
                {modalMode !== 'view' && (
                  <button 
                    type="submit" 
                    className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-teal-600/30 transition-all text-sm"
                  >
                    {modalMode === 'add' ? 'Confirm & Add Record' : 'Save Modifications'}
                  </button>
                )}
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

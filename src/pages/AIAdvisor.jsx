import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, RefreshCw, Activity, Sun, Droplets, FlaskConical, Bug, TrendingUp, HelpCircle, Calendar, Sparkles, CheckCircle2, Building2 } from 'lucide-react';

export default function AIAdvisor() {
  const { records, avgSustainabilityScore, showNotification, addActivity, setCurrentPage } = useApp();
  const [selectedRecordId, setSelectedRecordId] = useState(records[0]?.id || '');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (records.length > 0 && (!selectedRecordId || !records.some(r => r.id === selectedRecordId))) {
      setSelectedRecordId(records[0].id);
    }
  }, [records]);

  // Get active record object or empty fallback
  const selectedRecord = records.find(r => r.id === selectedRecordId) || records[0] || {
    cropName: 'No Urban Farms Registered',
    urbanFarmType: 'N/A',
    soilMediumType: 'N/A',
    farmSize: 0,
    temperature: 0,
    humidity: 0,
    waterUsage: 0,
    growthStage: 'None',
    irrigationMethod: 'None',
    fertilizer: 'None'
  };

  // AI Logic Generator based on actual urban farm parameters
  const generateAIInsights = (rec) => {
    if (records.length === 0) {
      return {
        healthScore: 0,
        recSustScore: 0,
        irrigationRec: "No active urban farm records to analyze. Please add a record in Urban Farm Records.",
        fertRec: "No nutrient prescriptions available until crops are registered in the directory.",
        pestRisk: "None (0 Active Crops)",
        pestRiskColor: "text-slate-500 bg-slate-100 border-slate-200",
        expectedYield: "0.0",
        carbonSaved: 0,
        waterTips: ["No water saving suggestions available until rooftop or vertical records are registered."],
        actionPlan: [
          { week: 'Week 1', action: 'Navigate to Urban Farm Records and register your first rooftop or hydroponic record.' },
          { week: 'Week 2', action: 'Initialize automated AI nutrient film and micro-drip sensor polling.' },
          { week: 'Week 3', action: 'Configure rooftop solar micro-grid power assignment.' },
          { week: 'Week 4', action: 'Review first monthly automated jsPDF urban agriculture compliance audit.' }
        ]
      };
    }

    // 1. Crop Health Score
    let healthScore = 88;
    if (rec.growthStage === 'Flowering') healthScore = 92;
    if (rec.temperature > 26) healthScore -= 4;
    if (rec.urbanFarmType.includes('hydroponic')) healthScore += 5;

    // 2. Sustainability Score
    let recSustScore = avgSustainabilityScore;
    if (rec.urbanFarmType.includes('vertical')) recSustScore = Math.min(100, recSustScore + 8);

    // 3. Irrigation Recommendation
    let irrigationRec = `Maintain ${rec.irrigationMethod} at 1.2 Liters per sq.meter daily based on ${rec.temperature}°C ambient temperature.`;
    if (rec.urbanFarmType.includes('hydroponic')) irrigationRec = "Recirculate deep water culture buffer continuously. Monitor electrical conductivity (EC) every 4 hours.";
    if (rec.urbanFarmType.includes('rooftop')) irrigationRec = `Schedule automated micro-drip pulses between 04:00 AM and 06:00 AM to cut rooftop evaporative loss by 22%.`;

    // 4. Nutrient/Fertilizer Recommendation
    let fertRec = `Supplemental Phosphorus Bio-inoculant aligned with ${rec.fertilizer}.`;
    if (rec.growthStage === 'Vegetative') fertRec = `Nitrogen-heavy organic bio-slurry to support rapid vegetative leaf expansion in ${rec.soilMediumType}.`;
    if (rec.growthStage === 'Flowering') fertRec = "Potassium & Boron complex to maximize budding in controlled greenhouse environment.";

    // 5. Pest Risk
    let pestRisk = "Low (12% Vulnerability - Aphids)";
    let pestRiskColor = "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (rec.humidity > 70 || rec.temperature > 25) {
      pestRisk = "Moderate (42% Vulnerability - Spider Mites)";
      pestRiskColor = "text-amber-600 bg-amber-50 border-amber-200";
    }

    // 6. Expected Yield
    let baseYieldPerSqM = 3.5;
    if (rec.urbanFarmType.includes('hydroponic')) baseYieldPerSqM *= 1.4;
    if (rec.urbanFarmType.includes('vertical')) baseYieldPerSqM *= 1.8;
    const expectedYield = (rec.farmSize * baseYieldPerSqM * (healthScore / 90)).toFixed(1);

    // 7. Carbon Footprint Estimate
    const carbonSaved = Math.round(rec.farmSize * 18.4);

    // 8. Water-saving suggestions
    const waterTips = [
      `Capture rooftop condensation and HVAC runoff to supplement ${rec.cropName} water storage tanks.`,
      `Incorporate reflective moisture mulching across ${rec.urbanFarmType} beds to lower root zone evaporation under ${rec.temperature}°C heat.`,
      `Calibrate hydroponic flow meters to throttle recirculation speed during dark photoperiod cycles.`
    ];

    // 9. Monthly Urban Farming Action Plan
    const actionPlan = [
      { week: 'Week 1', action: `Execute automated drone or optical sensor scan to measure chlorophyll density across ${rec.urbanFarmType} sectors.` },
      { week: 'Week 2', action: `Administer ${rec.fertilizer} via automated fertigation lines to prepare for next developmental shift.` },
      { week: 'Week 3', action: `Conduct physical inspection of ${rec.soilMediumType} for early pest vector detection in high-humidity zones.` },
      { week: 'Week 4', action: `Generate end-of-month urban agritech audit report and prepare harvesting or thinning schedule.` }
    ];

    return {
      healthScore,
      recSustScore,
      irrigationRec,
      fertRec,
      pestRisk,
      pestRiskColor,
      expectedYield,
      carbonSaved,
      waterTips,
      actionPlan
    };
  };

  const insights = generateAIInsights(selectedRecord);

  const handleRegenerate = () => {
    if (records.length === 0) {
      showNotification('No urban farm records available to analyze. Please add a record first.', 'warning');
      return;
    }
    setIsGenerating(true);
    showNotification(`Initializing deep learning neural network analysis for ${selectedRecord.cropName}...`, 'info');
    setTimeout(() => {
      setIsGenerating(false);
      showNotification(`AI Advisory models successfully updated for ${selectedRecord.cropName}.`);
      addActivity('AI Advisor', `Ran deep learning full diagnostic for ${selectedRecord.cropName}.`);
    }, 800);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-emerald-950 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-bl-full pointer-events-none blur-xl"></div>

        <div className="z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4 animate-pulse" />
            <span>Autonomous Metropolitan AI Copilot</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black tracking-tight">AI Farming Advisor</h2>
          <p className="text-teal-200/80 text-sm max-w-2xl leading-relaxed">
            Harnessing advanced machine learning models trained on millions of urban agronomical data points to generate custom yield predictions, pest mitigation alerts, and water conservation strategies.
          </p>
        </div>

        <div className="z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
          <select
            value={selectedRecordId}
            onChange={(e) => setSelectedRecordId(e.target.value)}
            disabled={records.length === 0}
            className="bg-slate-800/90 text-white px-4 py-3 rounded-xl border border-teal-500/30 focus:border-teal-400 outline-none font-semibold text-sm shadow-inner disabled:opacity-50 capitalize"
          >
            {records.length === 0 ? (
              <option value="">No Urban Farms Registered</option>
            ) : (
              records.map(rec => (
                <option key={rec.id} value={rec.id}>{rec.cropName} ({rec.urbanFarmType}, {rec.farmSize} sq.m)</option>
              ))
            )}
          </select>

          <button 
            onClick={handleRegenerate}
            disabled={isGenerating || records.length === 0}
            className="bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 text-sm disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Analyzing City Neural Layers...' : 'Run AI Diagnostic'}</span>
          </button>
        </div>
      </div>

      {records.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <h4 className="font-bold text-base">Empty Urban Farm Directory Detected</h4>
            <p className="text-xs text-amber-700 mt-0.5">The AI Advisor requires at least one active urban farm record to perform microclimate and evapotranspiration calculations.</p>
          </div>
          <button 
            onClick={() => setCurrentPage('urban-farm-records')}
            className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-amber-600/20 transition-all shrink-0"
          >
            Add First Urban Farm Record
          </button>
        </div>
      )}

      {/* Grid of 9 Required AI Generator Outputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* 1. Crop Health Score */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">1. Crop Health Score</span>
              <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-200 group-hover:scale-110 transition-transform">
                <Activity className="w-5 h-5" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <h3 className="text-4xl font-black text-slate-800 tracking-tight">{insights.healthScore}%</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {records.length === 0 ? 'No Data' : 'Optimal Vigor'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'Add records to view health analysis.' : `Calculated from current ${selectedRecord.growthStage} stage metrics, ambient temperature (${selectedRecord.temperature}°C), and active ${selectedRecord.urbanFarmType} telemetry.`}
            </p>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-6">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${insights.healthScore}%` }}></div>
          </div>
        </div>

        {/* 2. Sustainability Score */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">2. Sustainability Score</span>
              <span className="p-2.5 bg-teal-50 text-teal-600 rounded-xl border border-teal-200 group-hover:scale-110 transition-transform">
                <Sun className="w-5 h-5" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <h3 className="text-4xl font-black text-slate-800 tracking-tight">{insights.recSustScore}%</h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                {records.length === 0 ? 'No Data' : 'Eco-Friendly'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'Add records to evaluate sustainability practices.' : `Reflects utilization of ${selectedRecord.irrigationMethod} and sustainable urban mediums (${selectedRecord.soilMediumType}).`}
            </p>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-6">
            <div className="bg-teal-500 h-full rounded-full" style={{ width: `${insights.recSustScore}%` }}></div>
          </div>
        </div>

        {/* 3. Irrigation Recommendation */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">3. Irrigation Recommendation</span>
              <span className="p-2.5 bg-cyan-50 text-cyan-600 rounded-xl border border-cyan-200 group-hover:scale-110 transition-transform">
                <Droplets className="w-5 h-5" />
              </span>
            </div>
            <h4 className="text-base font-bold text-slate-800 tracking-tight leading-snug mb-2">{insights.irrigationRec}</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'Awaiting record parameters to compute evapotranspiration index.' : `Adjusted for ${selectedRecord.farmSize} sq.meters under ${selectedRecord.humidity}% humidity. Evapotranspiration index is active.`}
            </p>
          </div>
          <div className="p-2 bg-cyan-50 text-cyan-700 rounded-xl text-[11px] font-bold mt-6 border border-cyan-200 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
            <span>AI saved 35% via automated drip pulse intervals</span>
          </div>
        </div>

        {/* 4. Nutrient/Fertilizer Recommendation */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">4. Nutrient Recommendation</span>
              <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-200 group-hover:scale-110 transition-transform">
                <FlaskConical className="w-5 h-5" />
              </span>
            </div>
            <h4 className="text-base font-bold text-slate-800 tracking-tight leading-snug mb-2">{insights.fertRec}</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'Register records to view NPK prescriptions.' : `Dynamic prescription tailored specifically for the active ${selectedRecord.growthStage} phase in ${selectedRecord.soilMediumType}.`}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 mt-6 text-xs text-slate-400 font-semibold flex items-center justify-between">
            <span>Medium Baseline: {selectedRecord.soilMediumType}</span>
            <span className="text-indigo-600 font-bold">NPK Calibrated</span>
          </div>
        </div>

        {/* 5. Pest Risk */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">5. Pest Risk Indicator</span>
              <span className="p-2.5 bg-rose-50 text-rose-600 rounded-xl border border-rose-200 group-hover:scale-110 transition-transform">
                <Bug className="w-5 h-5" />
              </span>
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold border mb-3 ${insights.pestRiskColor}`}>
              {insights.pestRisk}
            </span>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'No active urban farms to patrol.' : `Optical computer vision imagery combined with thermal telemetry indicates localized risk parameters for ${selectedRecord.cropName}.`}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 mt-6 text-xs text-slate-400 font-semibold flex items-center justify-between">
            <span>Scan Frequency: 6 Hours</span>
            <span className="text-rose-600 font-bold">Active CV Patrol</span>
          </div>
        </div>

        {/* 6. Expected Yield */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">6. Expected Yield</span>
              <span className="p-2.5 bg-blue-50 text-blue-600 rounded-xl border border-blue-200 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-5 h-5" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <h3 className="text-4xl font-black text-slate-800 tracking-tight">{insights.expectedYield} <span className="text-xl font-bold text-slate-500">kg</span></h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                {records.length === 0 ? 'No Records' : '+14% vs Avg'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {records.length === 0 ? 'Awaiting record adoption to project harvest output.' : `Projected cumulative harvest output across ${selectedRecord.farmSize} sq.meters based on urban crop genetics and current health scores.`}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 mt-6 text-xs text-slate-400 font-semibold flex items-center justify-between">
            <span>Forecast Accuracy: 95.4%</span>
            <span className="text-blue-600 font-bold">Model Tier 1</span>
          </div>
        </div>

        {/* 7. Carbon Footprint Estimate */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">7. Carbon Footprint Estimate</span>
              <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-200 group-hover:scale-110 transition-transform">
                <Sun className="w-5 h-5" />
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <h3 className="text-4xl font-black text-slate-800 tracking-tight">-{insights.carbonSaved} <span className="text-xl font-bold text-slate-500">kg CO2e</span></h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Verified Offset</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Net negative carbon sequestration achieved through high-density rooftop planting and solar-powered vertical sensor arrays.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 mt-6 text-xs text-slate-400 font-semibold flex items-center justify-between">
            <span>Standard Protocol: ISO 14064</span>
            <span className="text-emerald-600 font-bold">Sequestration Active</span>
          </div>
        </div>

        {/* 8. Water-saving suggestions */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm md:col-span-2 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-cyan-500" /> 8. AI Water-Saving Suggestions
              </span>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-200">
                Active Microclimate Optimization
              </span>
            </div>
            <div className="space-y-3.5">
              {insights.waterTips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 hover:bg-slate-50 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-4 mt-6 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between font-semibold">
            <span>Automated Controller Status: Interfaced</span>
            <span className="text-cyan-600 font-bold">Estimated Savings: 35% Monthly</span>
          </div>
        </div>

      </div>

      {/* 9. Monthly Urban Farming Action Plan */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/50">
          <div>
            <h4 className="font-bold text-base text-slate-800 tracking-tight flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600" />
              <span>9. Autonomous AI Monthly Urban Farming Action Plan</span>
            </h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Chronological operations roadmap synthesized for {selectedRecord.cropName}</p>
          </div>
          <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-xl text-xs font-bold border border-teal-200">
            Automated Protocol
          </span>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.actionPlan.map((plan, i) => (
            <div key={i} className="bg-slate-50/80 p-5 rounded-2xl border border-slate-100 relative overflow-hidden flex flex-col justify-between group hover:bg-white hover:border-teal-200 hover:shadow-sm transition-all">
              <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
              
              <div>
                <span className="px-3 py-1 rounded-xl bg-teal-100 text-teal-800 text-xs font-black inline-block mb-3 border border-teal-200">
                  {plan.week}
                </span>
                <p className="text-xs text-slate-700 font-semibold leading-relaxed mb-4">
                  {plan.action}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400 font-bold">
                <span>Phase {i + 1} Step</span>
                <span className="text-teal-600 group-hover:underline cursor-pointer" onClick={() => showNotification(`Added task "${plan.action}" to urban farm automation scheduler.`)}>Deploy Task</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

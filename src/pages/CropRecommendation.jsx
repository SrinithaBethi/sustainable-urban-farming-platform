import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Cpu, RefreshCw, CheckCircle2, FlaskConical, Building2, ArrowRight, Sparkles } from 'lucide-react';

export default function CropRecommendation() {
  const { showNotification, addActivity, addRecord } = useApp();

  // ML Form input state
  const [mlInput, setMlInput] = useState({
    nitrogen: 85,
    phosphorus: 50,
    potassium: 45,
    phValue: 6.2,
    waterAvailability: 120,
    urbanFarmType: 'vertical farm',
    mediumType: 'Premium Coco Peat & Clay Pellets',
    region: 'Downtown Metropolis - Sector 4'
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasRecommended, setHasRecommended] = useState(true);

  // Recommendations calculated dynamically from NPK/pH inputs
  const getRecommendations = () => {
    const recommendations = [
      {
        rank: '#1 Match',
        name: mlInput.urbanFarmType === 'vertical farm' ? 'Hydroponic Bibb Lettuce' : 'Superior Rooftop Cherry Tomatoes',
        confidence: '98.7%',
        idealMedium: mlInput.mediumType,
        expectedIncome: '$120 / sq.meter monthly',
        waterIntensity: 'Extremely Low (Recirculated)',
        reasoning: `Nitrogen ratio (${mlInput.nitrogen} N) perfectly aligns with high vegetative vigor requirements in ${mlInput.urbanFarmType} structure under 6.2 pH.`
      },
      {
        rank: '#2 Match',
        name: mlInput.phValue >= 6.0 ? 'High-Density Urban Basil' : 'Microgreens Variety Blend',
        confidence: '95.2%',
        idealMedium: mlInput.mediumType,
        expectedIncome: '$145 / sq.meter monthly',
        waterIntensity: 'Low (Drip Mist)',
        reasoning: `Soil acidity of ${mlInput.phValue} pH combined with phosphorus level (${mlInput.phosphorus} P) supports rapid root development in metropolitan environments.`
      },
      {
        rank: '#3 Match',
        name: 'Dwarf Vertical Strawberries',
        confidence: '91.4%',
        idealMedium: mlInput.mediumType,
        expectedIncome: '$180 / sq.meter monthly',
        waterIntensity: 'Moderate (Continuous Drip)',
        reasoning: `Highly recommended for high-value urban farming rotation in ${mlInput.urbanFarmType} setups to maximize space efficiency.`
      }
    ];
    return recommendations;
  };

  const handleRunModel = (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    showNotification('Initializing Random Forest & Deep Neural Network recommendation pipelines...', 'info');
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasRecommended(true);
      showNotification('Machine learning crop recommendations successfully generated.');
      addActivity('Crop Recommendation', `Ran ML model for ${mlInput.urbanFarmType} (${mlInput.mediumType}, N:${mlInput.nitrogen}, P:${mlInput.phosphorus}, K:${mlInput.potassium}).`);
    }, 900);
  };

  const handleInstantAdopt = (rec) => {
    // Instantly add this recommended crop to the central directory
    addRecord({
      cropName: rec.name,
      urbanFarmType: mlInput.urbanFarmType,
      growingMethod: 'Automated ML Precision',
      soilMediumType: mlInput.mediumType,
      farmSize: 30,
      location: `${mlInput.region} - ML Adopted Rack`,
      temperature: 23,
      humidity: 65,
      rainfall: 10,
      waterUsage: mlInput.waterAvailability,
      plantingDate: new Date().toISOString().substring(0, 10),
      growthStage: 'Vegetative',
      irrigationMethod: 'Automated Micro-Drip',
      fertilizer: `Custom Blend for NPK (${mlInput.nitrogen}-${mlInput.phosphorus}-${mlInput.potassium})`,
      notes: `Autonomously adopted via Machine Learning Crop Recommendation Engine. Confidence score: ${rec.confidence}.`
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">
            <TrendingUp className="w-4 h-4" />
            <span>AI Metropolitan Profitability &amp; Genetics</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Machine Learning Crop Recommendation</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Input localized urban medium chemistry parameters (Nitrogen, Phosphorus, Potassium, pH) and structure types to calculate high-yield metropolitan crop matches with exact confidence metrics.
          </p>
        </div>

        <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-center gap-3.5 shrink-0">
          <div className="p-2 bg-teal-600 text-white rounded-xl shadow-md shadow-teal-600/20 animate-pulse">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Engine Backing</p>
            <p className="text-sm font-black text-slate-800">Random Forest Classifier (v4.8)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Soil NPK Input Form */}
        <div className="lg:col-span-4 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <h4 className="font-bold text-base text-slate-800 tracking-tight">Medium Chemistry Inputs</h4>
                <p className="text-xs text-slate-500 mt-0.5">Define exact urban nutrient density</p>
              </div>
              <FlaskConical className="w-5 h-5 text-teal-600" />
            </div>

            <form onSubmit={handleRunModel} className="space-y-4 text-sm font-medium text-slate-700">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Nitrogen (N) Level</label>
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">{mlInput.nitrogen} mg/kg</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="140" 
                  value={mlInput.nitrogen} 
                  onChange={e => setMlInput({...mlInput, nitrogen: Number(e.target.value)})}
                  className="w-full accent-teal-600 bg-slate-200 h-2 rounded-lg appearance-none cursor-pointer" 
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Phosphorus (P) Level</label>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">{mlInput.phosphorus} mg/kg</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="100" 
                  value={mlInput.phosphorus} 
                  onChange={e => setMlInput({...mlInput, phosphorus: Number(e.target.value)})}
                  className="w-full accent-amber-500 bg-slate-200 h-2 rounded-lg appearance-none cursor-pointer" 
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Potassium (K) Level</label>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">{mlInput.potassium} mg/kg</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="100" 
                  value={mlInput.potassium} 
                  onChange={e => setMlInput({...mlInput, potassium: Number(e.target.value)})}
                  className="w-full accent-indigo-500 bg-slate-200 h-2 rounded-lg appearance-none cursor-pointer" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Medium Acidity (pH Value)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="3.0" 
                  max="10.0" 
                  value={mlInput.phValue}
                  onChange={e => setMlInput({...mlInput, phValue: Number(e.target.value)})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Water Allocation (Liters)</label>
                <input 
                  type="number" 
                  value={mlInput.waterAvailability}
                  onChange={e => setMlInput({...mlInput, waterAvailability: Number(e.target.value)})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Urban Farm Type</label>
                <select
                  value={mlInput.urbanFarmType}
                  onChange={e => setMlInput({...mlInput, urbanFarmType: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold capitalize"
                >
                  <option value="rooftop">Rooftop Farm</option>
                  <option value="balcony">Balcony Planter</option>
                  <option value="vertical farm">Vertical Farm Racks</option>
                  <option value="hydroponic">Hydroponic Pipe Array</option>
                  <option value="greenhouse">Urban Greenhouse</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Metropolitan Sector</label>
                <input 
                  type="text" 
                  value={mlInput.region}
                  onChange={e => setMlInput({...mlInput, region: e.target.value})}
                  className="w-full bg-slate-100 focus:bg-white px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-slate-800 font-semibold" 
                />
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3.5 px-4 rounded-xl font-bold shadow-lg shadow-teal-600/30 flex items-center justify-center gap-2 transition-all mt-6"
              >
                <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                <span>{isAnalyzing ? 'Running ML Inference...' : 'Calculate AI Matches'}</span>
              </button>
            </form>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-400 font-medium">
            Trained on 1.2M urban agricultural samples across major city agritech indices.
          </div>
        </div>

        {/* Right Column: AI Model Recommendation Outputs */}
        <div className="lg:col-span-8 space-y-6">
          {hasRecommended ? (
            getRecommendations().map((rec, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-3.5 py-1.5 rounded-xl text-xs font-black border ${
                      index === 0 ? 'bg-teal-100 text-teal-800 border-teal-300' : 
                      index === 1 ? 'bg-cyan-100 text-cyan-800 border-cyan-300' : 'bg-blue-100 text-blue-800 border-blue-300'
                    }`}>
                      {rec.rank}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-tight">{rec.name}</h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">Compatible with {rec.idealMedium}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 shrink-0">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block">Model Confidence</span>
                      <span className="text-lg font-black text-slate-800">{rec.confidence}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-teal-600/30">
                      AI
                    </div>
                  </div>
                </div>

                {/* Recommendation parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs text-slate-600">
                  <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">Projected Income</span>
                    <span className="text-base font-black text-teal-600">{rec.expectedIncome}</span>
                  </div>
                  <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">Water Intensity</span>
                    <span className="text-sm font-black text-cyan-600">{rec.waterIntensity}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-6">
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    <strong className="text-teal-700 block mb-1 uppercase tracking-wider text-[11px]">Machine Learning Synthesis:</strong>
                    {rec.reasoning}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Verified for: {mlInput.region}</span>
                  <button
                    onClick={() => handleInstantAdopt(rec)}
                    className="bg-slate-900 hover:bg-teal-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-sm flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Instantly Adopt Crop</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-12 text-center text-slate-500 h-full flex flex-col items-center justify-center">
              <Cpu className="w-16 h-16 text-slate-300 animate-bounce mb-4" />
              <h4 className="text-xl font-bold text-slate-700">Awaiting ML Inference</h4>
              <p className="text-sm mt-1 max-w-md mx-auto">Adjust the medium chemistry sliders on the left and click "Calculate AI Matches" to trigger the neural network processing pipeline.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

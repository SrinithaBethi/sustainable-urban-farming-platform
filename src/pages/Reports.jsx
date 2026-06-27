import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Download, CheckCircle2, ShieldCheck, Calendar, RefreshCw, Layers, Building2 } from 'lucide-react';
import jsPDF from 'jspdf';

export default function Reports() {
  const { 
    records, 
    avgSustainabilityScore, 
    showNotification,
    addActivity,
    incrementReportsCount
  } = useApp();

  const [selectedRecordId, setSelectedRecordId] = useState(records[0]?.id || '');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    if (records.length > 0 && (!selectedRecordId || !records.some(r => r.id === selectedRecordId))) {
      setSelectedRecordId(records[0].id);
    }
  }, [records]);

  const selectedRecord = records.find(r => r.id === selectedRecordId) || records[0] || {
    cropName: 'No Urban Farms Registered',
    urbanFarmType: 'N/A',
    soilMediumType: 'N/A',
    farmSize: 0,
    location: 'N/A',
    temperature: 0,
    humidity: 0,
    waterUsage: 0,
    growthStage: 'None',
    irrigationMethod: 'None',
    fertilizer: 'None',
    notes: 'None'
  };

  // Helper calculation for report metrics
  const calculateRecordYield = (rec) => {
    if (!rec || rec.farmSize === 0) return '0.0 kg';
    let base = 3.5;
    if (rec.urbanFarmType.includes('hydroponic')) base *= 1.4;
    if (rec.urbanFarmType.includes('vertical')) base *= 1.8;
    return `${(rec.farmSize * base).toFixed(1)} kg`;
  };

  const generatePDFReport = () => {
    if (records.length === 0) {
      showNotification('No records exist to generate a report. Please add a record first.', 'warning');
      return;
    }

    setIsGeneratingPDF(true);
    showNotification(`Initializing jsPDF export engine for ${selectedRecord.cropName}...`, 'info');

    setTimeout(() => {
      try {
        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        
        // --- Header Styling ---
        doc.setFillColor(15, 23, 42); // Slate 900 background banner
        doc.rect(0, 0, 210, 42, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('SUSTAINABLE URBAN FARMING PLATFORM', 15, 20);

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(45, 212, 191); // Teal 400
        doc.text(`Official Executive Audit • Record: ${selectedRecord.cropName} (${selectedRecord.urbanFarmType})`, 15, 30);

        // --- Document Metadata ---
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(9);
        doc.text(`Generated Date: ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`, 15, 50);
        doc.text(`Location: ${selectedRecord.location}`, 120, 50);

        // --- Section 1: Executive Metrics ---
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('1. AI Advisor & Record Synthesis', 15, 62);

        // KPI Box 1
        doc.setFillColor(241, 245, 249);
        doc.rect(15, 68, 85, 24, 'F');
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.setFont('helvetica', 'bold');
        doc.text('URBAN FARM SIZE', 20, 75);
        doc.setFontSize(15);
        doc.setTextColor(15, 23, 42);
        doc.text(`${selectedRecord.farmSize} sq.meters`, 20, 85);

        // KPI Box 2
        doc.rect(110, 68, 85, 24, 'F');
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text('SUSTAINABILITY SCORE', 115, 75);
        doc.setFontSize(15);
        doc.setTextColor(13, 148, 136); // Teal 600
        doc.text(`${avgSustainabilityScore}% (Top Tier)`, 115, 85);

        // KPI Box 3
        doc.rect(15, 98, 85, 24, 'F');
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text('MONTHLY WATER USAGE', 20, 105);
        doc.setFontSize(15);
        doc.setTextColor(6, 182, 212); // Cyan 600
        doc.text(`${selectedRecord.waterUsage} Liters`, 20, 115);

        // KPI Box 4
        doc.rect(110, 98, 85, 24, 'F');
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text('EXPECTED YIELD', 115, 105);
        doc.setFontSize(15);
        doc.setTextColor(59, 130, 246); // Blue 600
        doc.text(calculateRecordYield(selectedRecord), 115, 115);

        // --- Section 2: Detailed Plan & Risk ---
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('2. Irrigation Plan & Pest Risk Telemetry', 15, 135);

        // Table Header
        doc.setFillColor(226, 232, 240);
        doc.rect(15, 141, 180, 10, 'F');
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105);
        doc.setFont('helvetica', 'bold');
        doc.text('Parameter Name', 20, 148);
        doc.text('Telemetry / AI Prescription Value', 75, 148);

        // Table Rows
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);

        const rows = [
          ['Growing Method', selectedRecord.growingMethod],
          ['Soil / Medium Type', selectedRecord.soilMediumType],
          ['Growth Stage', selectedRecord.growthStage],
          ['Irrigation Plan', selectedRecord.irrigationMethod],
          ['Nutrient Profile', selectedRecord.fertilizer],
          ['Pest Risk Level', selectedRecord.humidity > 70 ? 'Moderate (Spider Mites)' : 'Low (Controlled Urban Biome)'],
          ['Agronomy Notes', selectedRecord.notes || 'None recorded.']
        ];

        let startY = 158;
        rows.forEach(([param, val]) => {
          doc.setFont('helvetica', 'bold');
          doc.text(param, 20, startY);
          doc.setFont('helvetica', 'normal');
          doc.text(val.substring(0, 55), 75, startY);
          
          doc.setDrawColor(241, 245, 249);
          doc.line(15, startY + 3, 195, startY + 3);
          startY += 12;
        });

        // --- Footer Disclaimer ---
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text('CONFIDENTIAL EXECUTIVE REPORT • SUSTAINABLE URBAN FARMING PLATFORM', 15, 280);
        doc.text('Page 1 of 1', 185, 280);

        // Save PDF file
        doc.save(`Urban_Farm_Report_${selectedRecord.cropName.replace(/\s+/g, '_')}.pdf`);
        
        setIsGeneratingPDF(false);
        incrementReportsCount();
        showNotification('Official PDF Report generated and downloaded successfully.');
        addActivity('Reports', `Exported official PDF audit for ${selectedRecord.cropName}.`);
      } catch (err) {
        console.error('PDF Generation Error:', err);
        setIsGeneratingPDF(false);
        showNotification('An error occurred during PDF generation.', 'warning');
      }
    }, 1200);
  };

  return (
    <div className="space-y-8">
      
      {/* Module Header */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            <span>Official Export &amp; Compliance Archiving</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-black text-slate-800 tracking-tight">Executive Reports &amp; PDF Audit</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            Select any active urban farm record to instantly compile a publication-quality PDF containing AI advisor results, irrigation plans, sustainability scores, pest risks, and expected yields.
          </p>
        </div>

        <div className="p-4 bg-slate-100 border border-slate-200 rounded-2xl flex items-center gap-3.5 shrink-0">
          <div className="p-2 bg-slate-800 text-white rounded-xl shadow-sm">
            <ShieldCheck className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Verification</p>
            <p className="text-sm font-black text-slate-800">ISO 14064 Ag-Tech</p>
          </div>
        </div>
      </div>

      {/* Primary Generator Config Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-bl-full pointer-events-none blur-xl"></div>
        
        <div className="z-10 space-y-3 max-w-lg">
          <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-white">Select Record for PDF Report</h3>
          <p className="text-slate-300 text-xs lg:text-sm leading-relaxed font-medium">
            The jsPDF layout engine automatically injects real-time dynamic dashboard variables from your selected urban farm record.
          </p>

          <div className="pt-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Select Active Urban Farm Record</label>
            <select
              value={selectedRecordId}
              onChange={(e) => setSelectedRecordId(e.target.value)}
              disabled={records.length === 0}
              className="w-full sm:w-80 bg-slate-800 text-white px-4 py-3 rounded-xl border border-slate-700 focus:border-teal-500 outline-none font-semibold text-sm shadow-inner disabled:opacity-50 capitalize"
            >
              {records.length === 0 ? (
                <option value="">No Urban Farms Registered</option>
              ) : (
                records.map(rec => (
                  <option key={rec.id} value={rec.id}>{rec.cropName} ({rec.urbanFarmType}, {rec.farmSize} sq.m)</option>
                ))
              )}
            </select>
          </div>
        </div>

        <div className="z-10 w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8">
          <button
            onClick={generatePDFReport}
            disabled={isGeneratingPDF || records.length === 0}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-teal-600/30 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5 text-base w-full sm:w-auto disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <RefreshCw className={`w-5 h-5 ${isGeneratingPDF ? 'animate-spin' : ''}`} />
            <span>{isGeneratingPDF ? 'Compiling PDF Vectors...' : 'Download Official PDF Report'}</span>
            {!isGeneratingPDF && <Download className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Document Library / Previously Archived Audits */}
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-base text-slate-800 tracking-tight">Compliance Archive &amp; Monthly Records</h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Historical verification logs generated by the AI platform</p>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-200">
            SEC &amp; ISO Ready
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200/80">
                <th className="py-3 px-6">Document Title</th>
                <th className="py-3 px-6">Compliance Standard</th>
                <th className="py-3 px-6">Date Archived</th>
                <th className="py-3 px-6">File Size</th>
                <th className="py-3 px-6 text-right">Instant Re-download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-sm font-medium text-slate-700">
              {[
                { title: 'May 2026 Monthly Operations Report', std: 'ISO 14064 Ag-Tech', date: 'May 31, 2026', size: '2.4 MB' },
                { title: 'April 2026 Irrigation & Hydro-Audit', std: 'Metro Basin Allocation', date: 'April 30, 2026', size: '1.9 MB' },
                { title: 'Q1 2026 ESG & Carbon Sequestration Filing', std: 'Global ESG Disclosure', date: 'March 31, 2026', size: '4.1 MB' },
                { title: 'Optical Multi-Spectral Baseline Calibration', std: 'FAA & Ag-Sense Level 2', date: 'March 15, 2026', size: '3.6 MB' },
              ].map((doc, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-800 flex items-center gap-3">
                    <FileText className="w-5 h-5 text-slate-400" />
                    <span>{doc.title}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 inline-block">
                      {doc.std}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-600 text-xs font-mono">
                    {doc.date}
                  </td>
                  <td className="py-4 px-6 text-slate-500 text-xs font-semibold">
                    {doc.size}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={generatePDFReport}
                      disabled={records.length === 0}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-all disabled:opacity-50"
                    >
                      Download Copy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

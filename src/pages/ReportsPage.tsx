import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, Download, FileText, Calendar, Filter } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { addToast } = useApp();

  const handleExport = (format: string) => {
    addToast('Report Exported', `Generated CityCare Hospital operational report in .${format} format.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-brand-400" /> Hospital Analytics & Reports
          </h1>
          <p className="text-xs text-slate-400 mt-1">Export executive operational, financial, clinical, and bed telemetry datasets</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('csv')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Executive PDF</span>
          </button>
        </div>
      </div>

      {/* Report Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Report 1 */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="text-sm font-bold text-slate-900">Patient Demographics & Volume</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            OPD vs IPD breakdown, new vs returning patient ratio, and age distribution metrics.
          </p>
          <button onClick={() => handleExport('csv')} className="text-xs text-brand-600 font-semibold hover:underline">
            Download Dataset →
          </button>
        </div>

        {/* Report 2 */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="text-sm font-bold text-slate-900">Revenue & Financial Statements</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Consultation fees, diagnostics, pharmacy sales, room tariffs, GST compliance, and TPA insurance claim settlements.
          </p>
          <button onClick={() => handleExport('csv')} className="text-xs text-brand-600 font-semibold hover:underline">
            Download Dataset →
          </button>
        </div>

        {/* Report 3 */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="text-sm font-bold text-slate-900">Clinical & Mortality Audit</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Specialty consultation outcomes, infection rates, emergency triage response times, and ICU length of stay.
          </p>
          <button onClick={() => handleExport('csv')} className="text-xs text-brand-600 font-semibold hover:underline">
            Download Dataset →
          </button>
        </div>

        {/* Report 4 */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
            04
          </div>
          <h3 className="text-sm font-bold text-slate-900">Bed Capacity Telemetry</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ward turnaround time, cleaning delays, bed turnover rate, and specialty bed occupancy ratios.
          </p>
          <button onClick={() => handleExport('csv')} className="text-xs text-brand-600 font-semibold hover:underline">
            Download Dataset →
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, CheckCircle2, Clock, FileText } from 'lucide-react';

export const InsurancePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-purple-600" /> TPA Insurance Claims & Pre-Authorization
          </h1>
          <p className="text-xs text-slate-400 mt-1">Cashless pre-authorization, claim submissions, and settlement tracking</p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Active Insurance Claims</h3>
        <div className="divide-y divide-slate-200 text-xs">
          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900">Claim #CLM-2026-9021 • Rahul Sharma</div>
              <div className="text-slate-500">Star Health Comprehensive — Policy #SH-88912-01</div>
            </div>
            <div className="text-right">
              <div className="font-bold font-mono text-emerald-400">₹45,000 Approved</div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-700 font-bold">Approved</span>
            </div>
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900">Claim #CLM-2026-9022 • Ananya Verma</div>
              <div className="text-slate-500">ICICI Lombard Health Care — Policy #IL-34102-99</div>
            </div>
            <div className="text-right">
              <div className="font-bold font-mono text-amber-400">₹62,500 Under Review</div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-700 font-bold">Under Review</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

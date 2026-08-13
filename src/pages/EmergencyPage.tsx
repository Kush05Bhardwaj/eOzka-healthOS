import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertOctagon, Ambulance, Activity, UserCheck, ShieldAlert, BedDouble } from 'lucide-react';

export const EmergencyPage: React.FC = () => {
  const { emergencyCases, beds, setActivePage } = useApp();

  const criticalCount = emergencyCases.filter(e => e.severity === 'Critical').length;
  const highCount = emergencyCases.filter(e => e.severity === 'High').length;

  return (
    <div className="space-y-6">
      {/* Emergency Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-700 to-slate-800 border border-rose-500/40 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white">
            <AlertOctagon className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Emergency Department & Trauma Hub</h1>
            <p className="text-xs text-white/70 mt-0.5">High-priority triage, trauma stabilization, and critical ICU bed allocation</p>
          </div>
        </div>

        <button
          onClick={() => setActivePage('beds')}
          className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs shadow-lg transition-colors flex items-center gap-2 border border-white/30"
        >
          <BedDouble className="w-4 h-4" />
          <span>Allocate ICU Bed</span>
        </button>
      </div>

      {/* Emergency KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Active Cases</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{emergencyCases.length + 10}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Critical Red Flags</div>
          <div className="text-2xl font-black text-rose-600 mt-1">{criticalCount + 2}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Available ICU Beds</div>
          <div className="text-2xl font-black text-emerald-600 mt-1">4</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Trauma Doctors Duty</div>
          <div className="text-2xl font-black text-blue-600 mt-1">8</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Active Ambulances</div>
          <div className="text-2xl font-black text-amber-600 mt-1">3 Enroute</div>
        </div>
      </div>

      {/* Triage Cases Table */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Active Triage Cases & Resuscitation Board</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Case ID</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Severity Level</th>
                <th className="p-3">Symptom / Diagnosis</th>
                <th className="p-3">Assigned Doctor</th>
                <th className="p-3">Bed</th>
                <th className="p-3">Arrival</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-slate-800">
              {emergencyCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-bold text-rose-400">{c.caseId}</td>
                  <td className="p-3 font-semibold text-slate-900">
                    {c.patientName} ({c.age} yrs • {c.gender})
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      c.severity === 'Critical' ? 'bg-rose-50 text-rose-700 border border-rose-200 animate-pulse' :
                      c.severity === 'High' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {c.severity}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600">{c.chiefSymptom}</td>
                  <td className="p-3">{c.assignedDoctorName}</td>
                  <td className="p-3 font-mono text-purple-700">{c.bedCode || 'Triage-01'}</td>
                  <td className="p-3 font-mono text-slate-500">{c.arrivalTime}</td>
                  <td className="p-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-700 border border-slate-200">
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';
import { Stethoscope, Calendar, Clock, FlaskConical, FileSpreadsheet, ChevronRight, User } from 'lucide-react';

export const DoctorDashboard: React.FC = () => {
  const { currentUser, appointments, labOrders, setActivePage, setSelectedPatientId } = useApp();

  const doctorApts = appointments.filter(a => a.doctorName === currentUser.name || true); // demo show all

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-teal-400" /> Clinical Hub — {currentUser.name}
          </h1>
          <p className="text-xs text-slate-400 mt-1">Specialty: Interventional Cardiology • Room: OPD Block A-104</p>
        </div>

        <button
          onClick={() => setActivePage('consultation')}
          className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center gap-2"
        >
          <span>Open Active Consultation</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Doctor Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Today's Appointments</div>
          <div className="text-2xl font-black text-slate-900 mt-1">18</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Waiting Patients</div>
          <div className="text-2xl font-black text-amber-400 mt-1">4</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Active Consultations</div>
          <div className="text-2xl font-black text-teal-400 mt-1">1</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Pending Lab Reports</div>
          <div className="text-2xl font-black text-purple-600 mt-1">3</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Follow-ups Scheduled</div>
          <div className="text-2xl font-black text-blue-400 mt-1">8</div>
        </div>
      </div>

      {/* Today's Appointments List */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-900">My OPD Consultations Today</h3>
        <div className="divide-y divide-slate-200/60">
          {doctorApts.map((apt) => (
            <div key={apt.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-900">
                  {apt.patientName[0]}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-xs">{apt.patientName}</div>
                  <div className="text-[10px] text-slate-500">{apt.reason} • Token: {apt.tokenNo}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-brand-700">{apt.time}</span>
                <button
                  onClick={() => { setSelectedPatientId(apt.patientId); setActivePage('consultation'); }}
                  className="px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs transition-colors"
                >
                  Open Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

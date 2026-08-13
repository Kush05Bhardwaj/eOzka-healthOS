import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Volume2, Play, SkipForward, CheckCircle2, User, Stethoscope } from 'lucide-react';

export const OPDQueuePage: React.FC = () => {
  const { appointments, checkInAppointment, setActivePage, setSelectedPatientId, addToast } = useApp();
  const [currentServingToken, setCurrentServingToken] = useState('C-021');

  const handleCallPatient = (token: string, name: string) => {
    setCurrentServingToken(token);
    addToast('Patient Called', `Token ${token} (${name}) announced on OPD speaker queue.`, 'info');
  };

  const handleStartConsultation = (apt: any) => {
    setSelectedPatientId(apt.patientId);
    setActivePage('consultation');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Clock className="w-6 h-6 text-brand-400" /> OPD Live Queue Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time outpatient consultation token tracking & room announcements</p>
        </div>
      </div>

      {/* Large Now Serving Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-700 to-purple-700 border border-brand-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white font-black font-mono text-3xl shadow-xl animate-pulse">
            {currentServingToken}
          </div>
          <div>
            <div className="text-xs font-bold text-white/80 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              NOW SERVING • OPD BLOCK A (ROOM 104)
            </div>
            <div className="text-2xl font-black text-white mt-1">Dr. Priya Rao — Cardiology</div>
            <div className="text-xs text-white/70 mt-1">Current Patient: Rahul Sharma (PT-2026-001284)</div>
          </div>
        </div>

        <button
          onClick={() => handleCallPatient('C-024', 'Rahul Sharma')}
          className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-xl transition-all transform hover:-translate-y-0.5"
        >
          <Volume2 className="w-4 h-4" />
          <span>Announce Next Token (C-024)</span>
        </button>
      </div>

      {/* Queue Table */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-900">Cardiology OPD — Today's Live Tokens</h3>
          <span className="text-xs text-slate-400 font-mono">4 Patients Waiting</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Token</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Arrival</th>
                <th className="p-3">Status</th>
                <th className="p-3">Wait Time</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-slate-800">
              {appointments.map((apt, idx) => (
                <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-black text-purple-700 text-sm">{apt.tokenNo}</td>
                  <td className="p-3 font-semibold text-slate-900">
                    {apt.patientName}
                    <div className="text-[10px] text-slate-400 font-normal">ID: {apt.patientId}</div>
                  </td>
                  <td className="p-3">{apt.doctorName}</td>
                  <td className="p-3 text-slate-500">{apt.arrivalTime || '10:24 AM'}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      apt.status === 'Checked In' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                      apt.status === 'In Consultation' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                      'bg-slate-100 border-slate-300 text-slate-600'
                    }`}>
                      {apt.status === 'Checked In' ? 'Waiting in OPD Lobby' : apt.status}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-amber-600">{14 + idx * 8} mins</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleCallPatient(apt.tokenNo, apt.patientName)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold transition-colors"
                    >
                      Call
                    </button>
                    <button
                      onClick={() => handleStartConsultation(apt)}
                      className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-[10px] font-semibold transition-colors"
                    >
                      Start Consult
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
};

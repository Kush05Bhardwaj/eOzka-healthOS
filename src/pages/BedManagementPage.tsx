import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Grid, BedDouble, CheckCircle2, User, X, ShieldAlert, Sparkles } from 'lucide-react';
import { BedStatus } from '../types';

export const BedManagementPage: React.FC = () => {
  const { beds, updateBedStatus, setSelectedPatientId, setActivePage } = useApp();
  const [selectedBed, setSelectedBed] = useState<any>(null);

  const totalBeds = beds.length;
  const occupied = beds.filter(b => b.status === 'Occupied').length;
  const available = beds.filter(b => b.status === 'Available').length;
  const cleaning = beds.filter(b => b.status === 'Cleaning').length;

  const handleBedClick = (bed: any) => {
    setSelectedBed(bed);
  };

  const getStatusStyle = (status: BedStatus) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-950/80 border-emerald-500/50 text-emerald-700 hover:border-emerald-400';
      case 'Occupied':
        return 'bg-blue-950/80 border-blue-500/50 text-blue-700 hover:border-blue-400';
      case 'Reserved':
        return 'bg-purple-950/80 border-purple-500/50 text-purple-700 hover:border-purple-400';
      case 'Cleaning':
        return 'bg-amber-950/80 border-amber-500/50 text-amber-700 hover:border-amber-400';
      case 'Maintenance':
        return 'bg-slate-100 border-slate-300 text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Grid className="w-6 h-6 text-brand-400" /> Inpatient Bed Grid Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time floor, ward, and room bed occupancy matrix</p>
        </div>

        <button
          onClick={() => setActivePage('admissions')}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center gap-2"
        >
          <BedDouble className="w-4 h-4" />
          <span>New IPD Admission</span>
        </button>
      </div>

      {/* Bed Status Legend Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-700">Available ({available})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-slate-700">Occupied ({occupied})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-slate-700">Reserved (1)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-slate-700">Cleaning ({cleaning})</span>
          </div>
        </div>

        <span className="text-slate-500 font-mono">Total Capacity: 250 Inpatient Beds</span>
      </div>

      {/* Visual Hospital Ward Bed Matrix */}
      <div className="space-y-6">
        {/* Ward A */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
            <span>Main Wing — 1st Floor (Cardiology Ward A)</span>
            <span className="text-xs text-slate-400 font-mono">Room 101 - 104</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {beds.filter(b => b.ward.includes('Cardiology')).map((b) => (
              <div
                key={b.id}
                onClick={() => handleBedClick(b)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 shadow-lg space-y-2 ${getStatusStyle(b.status)}`}
              >
                <div className="flex items-center justify-between font-mono font-black text-base">
                  <span>{b.bedCode}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border bg-slate-50/60">
                    {b.status}
                  </span>
                </div>

                {b.occupiedByPatientName ? (
                  <div className="text-xs pt-2 border-t border-slate-200/60">
                    <div className="font-bold text-slate-900 truncate">{b.occupiedByPatientName}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">Dr: {b.assignedDoctorName}</div>
                  </div>
                ) : (
                  <div className="text-[11px] pt-2 opacity-70 italic">Ready for admission</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ICU Block */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
            <span>Critical Care Block — 2nd Floor (Intensive Care Unit)</span>
            <span className="text-xs text-rose-400 font-mono font-bold">ICU Trauma Ward</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {beds.filter(b => b.ward.includes('Intensive')).map((b) => (
              <div
                key={b.id}
                onClick={() => handleBedClick(b)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 shadow-lg space-y-2 ${getStatusStyle(b.status)}`}
              >
                <div className="flex items-center justify-between font-mono font-black text-base">
                  <span>{b.bedCode}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border bg-slate-50/60">
                    {b.status}
                  </span>
                </div>

                {b.occupiedByPatientName ? (
                  <div className="text-xs pt-2 border-t border-slate-200/60">
                    <div className="font-bold text-slate-900 truncate">{b.occupiedByPatientName}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">Dr: {b.assignedDoctorName}</div>
                  </div>
                ) : (
                  <div className="text-[11px] pt-2 opacity-70 italic">Ready for Stat Emergency</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bed Detail Drawer / Modal */}
      {selectedBed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] text-brand-400 font-mono font-bold uppercase">Bed Details</span>
                <h3 className="text-lg font-bold text-slate-900">{selectedBed.bedCode} — {selectedBed.ward}</h3>
              </div>
              <button onClick={() => setSelectedBed(null)} className="p-1 text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Current Status:</span>
                  <span className="font-bold text-brand-700 uppercase">{selectedBed.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Building / Floor:</span>
                  <span className="text-slate-900">{selectedBed.building} ({selectedBed.floor})</span>
                </div>
              </div>

              {selectedBed.occupiedByPatientName && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-900 text-sm">{selectedBed.occupiedByPatientName}</div>
                  <div className="text-slate-500">Patient ID: {selectedBed.occupiedByPatientId}</div>
                  <div className="text-slate-500">Assigned Doctor: {selectedBed.assignedDoctorName}</div>
                  <div className="text-slate-500">Admission Date: {selectedBed.admissionDate}</div>
                  <div className="text-slate-500">Expected Discharge: {selectedBed.expectedDischarge}</div>

                  <button
                    onClick={() => {
                      if (selectedBed.occupiedByPatientId) setSelectedPatientId(selectedBed.occupiedByPatientId);
                      setActivePage('patient_profile');
                    }}
                    className="w-full mt-2 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold"
                  >
                    View Patient EMR Profile
                  </button>
                </div>
              )}

              <div className="pt-2 flex justify-between gap-2">
                <button
                  onClick={() => { updateBedStatus(selectedBed.id, 'Cleaning'); setSelectedBed(null); }}
                  className="flex-1 py-2 rounded-xl bg-amber-950 border border-amber-800 text-amber-700 font-bold"
                >
                  Mark Cleaning
                </button>
                <button
                  onClick={() => { updateBedStatus(selectedBed.id, 'Available'); setSelectedBed(null); }}
                  className="flex-1 py-2 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-700 font-bold"
                >
                  Mark Available
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

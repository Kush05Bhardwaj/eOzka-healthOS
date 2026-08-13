import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BedDouble, CheckCircle2, FileText, UserPlus, X, ShieldCheck } from 'lucide-react';

export const AdmissionsPage: React.FC = () => {
  const { patients, beds, admitPatient, setActivePage, addToast } = useApp();

  const [selectedPatientId, setSelectedPatientId] = useState('PT-2026-001284');
  const [selectedBedId, setSelectedBedId] = useState(beds.find(b => b.status === 'Available')?.id || 'b-101');
  const [doctorName, setDoctorName] = useState('Dr. Priya Rao');
  const [department, setDepartment] = useState('Cardiology');
  const [reason, setReason] = useState('Acute coronary syndrome observation & angiography');

  const [dischargeChecklist, setDischargeChecklist] = useState({
    doctor: true,
    nursing: true,
    pharmacy: true,
    lab: true,
    billing: true,
    insurance: true
  });

  const handleAdmitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    admitPatient(selectedBedId, selectedPatientId, doctorName);
    setActivePage('beds');
  };

  const handleDischargeComplete = () => {
    addToast('Discharge Summary Generated', 'Patient Rahul Sharma cleared by all 6 departments. Invoice finalized.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <BedDouble className="w-6 h-6 text-brand-400" /> IPD Admissions & Discharge Workspace
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage inpatient room assignments, ward clearings, and discharge summaries</p>
        </div>
      </div>

      {/* Grid: New Admission Form + Discharge Clearance Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form 1: Admit Patient */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-brand-400" /> Admit Patient to Inpatient Ward
          </h3>

          <form onSubmit={handleAdmitSubmit} className="space-y-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Select Patient *</label>
              <select
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.patientId}>
                    {p.name} ({p.patientId}) — Age {p.age}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Cardiology">Cardiology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Neurology">Neurology</option>
                  <option value="ICU Critical Care">ICU Critical Care</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Assigned Doctor</label>
                <input
                  type="text"
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Select Available Bed *</label>
              <select
                value={selectedBedId}
                onChange={(e) => setSelectedBedId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white font-mono"
              >
                {beds.filter(b => b.status === 'Available').map(b => (
                  <option key={b.id} value={b.id}>
                    Bed {b.bedCode} — {b.ward} ({b.building})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Admission Diagnosis / Reason</label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg transition-colors"
            >
              Admit Patient & Assign Bed
            </button>
          </form>
        </div>

        {/* Form 2: Discharge Clearance Checklist */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Patient Discharge Workflow Checklist
            </h3>
            <p className="text-slate-500 mt-0.5">Active Inpatient: Rahul Sharma (Bed A-102)</p>
          </div>

          <div className="space-y-2.5">
            {[
              { key: 'doctor', label: 'Doctor Clinical Clearance & Discharge Summary' },
              { key: 'nursing', label: 'Nursing Vital Signs & Medication Handover' },
              { key: 'pharmacy', label: 'Pharmacy Discharge Medication Dispensed' },
              { key: 'lab', label: 'Laboratory Diagnostic Reports Completed' },
              { key: 'billing', label: 'Final Hospital Bill Invoice Settled' },
              { key: 'insurance', label: 'TPA Insurance Claim Approval Received' }
            ].map(item => (
              <label key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-white font-medium">{item.label}</span>
                <input
                  type="checkbox"
                  checked={(dischargeChecklist as any)[item.key]}
                  onChange={(e) => setDischargeChecklist({ ...dischargeChecklist, [item.key]: e.target.checked })}
                  className="rounded border-slate-300 bg-slate-900 text-emerald-600 focus:ring-0 w-4 h-4"
                />
              </label>
            ))}
          </div>

          <button
            onClick={handleDischargeComplete}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Discharge Summary & Close Admission</span>
          </button>
        </div>
      </div>
    </div>
  );
};

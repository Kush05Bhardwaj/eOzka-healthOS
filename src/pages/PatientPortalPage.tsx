import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Calendar, FileText, FlaskConical, Receipt, Pill, Download, Eye, Sparkles } from 'lucide-react';

export const PatientPortalPage: React.FC = () => {
  const { patients, appointments, prescriptions, labOrders, bills, setActivePage } = useApp();

  // Rahul Sharma default patient portal
  const patient = patients.find(p => p.patientId === 'PT-2026-001284') || patients[0];
  const myAppointments = appointments.filter(a => a.patientId === patient.patientId);
  const myPrescriptions = prescriptions.filter(p => p.patientId === patient.patientId);
  const myLabs = labOrders.filter(l => l.patientId === patient.patientId);
  const myBills = bills.filter(b => b.patientId === patient.patientId);

  return (
    <div className="space-y-6">
      {/* Patient Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-950 via-slate-900 to-purple-950 border border-brand-500/40 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-600/30 border border-brand-500/50 flex items-center justify-center text-white font-extrabold text-xl shadow-inner">
            {patient.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="text-xs font-bold text-brand-700 uppercase tracking-wider">Patient Portal • Welcome</div>
            <h1 className="text-2xl font-extrabold text-slate-900">Hello, {patient.name}</h1>
            <p className="text-xs text-slate-400 mt-0.5">Patient ID: {patient.patientId} • Blood Group: {patient.bloodGroup} • Emergency: {patient.emergencyContact.name}</p>
          </div>
        </div>

        <button
          onClick={() => setActivePage('appointments')}
          className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Request New Appointment</span>
        </button>
      </div>

      {/* Patient Portal Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="text-xs text-slate-500">Upcoming Appointment</div>
          <div className="text-base font-bold text-slate-900">Today at 10:30 AM</div>
          <div className="text-xs text-brand-700">Dr. Priya Rao (Cardiology)</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="text-xs text-slate-500">Active Prescriptions</div>
          <div className="text-base font-bold text-teal-400">{myPrescriptions.length} Active E-Rx</div>
          <div className="text-xs text-slate-500">Atorvastatin & Paracetamol</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="text-xs text-slate-500">Diagnostic Reports</div>
          <div className="text-base font-bold text-amber-400">{myLabs.length} Lab Test Reports</div>
          <div className="text-xs text-amber-700">CBC Completed (Verified)</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="text-xs text-slate-500">Hospital Billing</div>
          <div className="text-base font-bold text-emerald-400">Status: PAID</div>
          <div className="text-xs text-slate-500">UPI Payment Settled</div>
        </div>
      </div>

      {/* Patient Digital Medical Records */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prescriptions */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Pill className="w-4 h-4 text-teal-400" /> Digital E-Prescriptions
          </h3>

          <div className="space-y-3">
            {myPrescriptions.map((rx) => (
              <div key={rx.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{rx.prescriptionId}</span>
                  <span className="text-slate-500">{rx.date}</span>
                </div>
                <div className="text-slate-700">Prescribed by {rx.doctorName} ({rx.department})</div>
                <div className="pt-2 border-t border-slate-900 space-y-1">
                  {rx.medications.map((m, idx) => (
                    <div key={idx} className="flex justify-between text-slate-400 text-[11px]">
                      <span>{m.medicineName} ({m.dosage})</span>
                      <span className="font-mono">{m.frequency}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Diagnostic Reports */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-amber-400" /> Diagnostic Test Reports
          </h3>

          <div className="space-y-3">
            {myLabs.map((lab) => (
              <div key={lab.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{lab.testName}</span>
                  <span className="text-amber-600">{lab.status}</span>
                </div>
                <div className="text-slate-500">{lab.orderId} • Ordered on {lab.orderedAt}</div>

                {lab.results && (
                  <div className="pt-2 border-t border-slate-900 space-y-1 text-[11px]">
                    {lab.results.map((r: any, idx: number) => (
                      <div key={idx} className="flex justify-between">
                        <span className="text-slate-700">{r.parameter}:</span>
                        <span className="font-bold text-emerald-400">{r.result} {r.unit} ({r.status})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

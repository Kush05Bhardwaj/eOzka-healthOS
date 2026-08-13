import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Calendar,
  BedDouble,
  FileSpreadsheet,
  FlaskConical,
  Receipt,
  Phone,
  Mail,
  MapPin,
  Heart,
  Activity,
  Thermometer,
  Weight,
  Clock,
  ShieldCheck,
  CheckCircle2,
  FileText,
  AlertTriangle
} from 'lucide-react';

export const PatientProfilePage: React.FC = () => {
  const {
    patients,
    selectedPatientId,
    appointments,
    prescriptions,
    labOrders,
    bills,
    setActivePage,
    bookAppointment,
    createPrescription,
    orderLabTest
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'history' | 'consultations' | 'prescriptions' | 'laboratory' | 'billing' | 'timeline'
  >('overview');

  const patient = patients.find(p => p.patientId === selectedPatientId || p.id === selectedPatientId) || patients[0];

  const patientAppointments = appointments.filter(a => a.patientId === patient.patientId);
  const patientPrescriptions = prescriptions.filter(p => p.patientId === patient.patientId);
  const patientLabs = labOrders.filter(l => l.patientId === patient.patientId);
  const patientBills = bills.filter(b => b.patientId === patient.patientId);

  return (
    <div className="space-y-6">
      {/* Patient Profile Header Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-brand-950/60 border border-slate-200 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-600/30 border border-brand-500/40 flex items-center justify-center text-brand-700 font-extrabold text-2xl shadow-inner">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-extrabold text-slate-900">{patient.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-950 border border-brand-800 text-brand-700 text-xs font-mono font-bold">
                  {patient.patientId}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                  patient.status === 'Admitted' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                  patient.status === 'Emergency' ? 'bg-rose-50 border-rose-200 text-rose-700' :
                  'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}>
                  {patient.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-4">
                <span>{patient.age} yrs • {patient.gender}</span>
                <span>Blood Group: <strong className="text-slate-800">{patient.bloodGroup}</strong></span>
                <span>Reg Date: {patient.registrationDate}</span>
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                bookAppointment({ patientId: patient.patientId, patientName: patient.name, doctorName: 'Dr. Priya Rao', department: 'Cardiology' });
                setActivePage('appointments');
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800 text-purple-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Apt
            </button>
            <button
              onClick={() => {
                createPrescription({ patientId: patient.patientId, patientName: patient.name });
                setActivePage('consultation');
              }}
              className="px-3 py-1.5 rounded-xl bg-teal-950 hover:bg-teal-900 border border-teal-800 text-teal-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" /> Prescription
            </button>
            <button
              onClick={() => {
                orderLabTest({ patientId: patient.patientId, patientName: patient.name });
                setActivePage('laboratory');
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-950 hover:bg-amber-900 border border-amber-800 text-amber-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <FlaskConical className="w-3.5 h-3.5" /> Order Lab
            </button>
            <button
              onClick={() => setActivePage('billing')}
              className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-md"
            >
              <Receipt className="w-3.5 h-3.5" /> Bill Invoice
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500">Phone</div>
              <div className="font-semibold text-slate-900">{patient.phone}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500">Email</div>
              <div className="font-semibold text-slate-900">{patient.email}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500">Address</div>
              <div className="font-semibold text-slate-900 truncate max-w-[180px]">{patient.address}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500">Emergency Contact</div>
              <div className="font-semibold text-slate-900">{patient.emergencyContact.name} ({patient.emergencyContact.relationship})</div>
            </div>
          </div>
        </div>

        {/* Allergies Warning */}
        {patient.allergies && patient.allergies.length > 0 && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-800/60 flex items-center gap-2 text-xs text-rose-200">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>
              <strong>Known Allergies:</strong> {patient.allergies.join(', ')}
            </span>
          </div>
        )}
      </div>

      {/* Tabs Bar */}
      <div className="border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'timeline', label: 'Medical Timeline' },
          { id: 'consultations', label: `Consultations (${patientAppointments.length})` },
          { id: 'prescriptions', label: `Prescriptions (${patientPrescriptions.length})` },
          { id: 'laboratory', label: `Lab Investigations (${patientLabs.length})` },
          { id: 'billing', label: `Billing (${patientBills.length})` }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-brand-500 text-brand-700 bg-brand-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Recent Vitals */}
          {patient.vitals && (
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-brand-400" /> Recorded Vitals ({patient.vitals.recordedAt})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">Blood Pressure</div>
                  <div className="text-base font-bold text-slate-900 mt-1">{patient.vitals.bloodPressure}</div>
                  <div className="text-[10px] text-slate-500">mmHg</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">Heart Rate</div>
                  <div className="text-base font-bold text-emerald-400 mt-1">{patient.vitals.heartRate}</div>
                  <div className="text-[10px] text-slate-500">bpm</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">Temperature</div>
                  <div className="text-base font-bold text-amber-400 mt-1">{patient.vitals.temperature}°F</div>
                  <div className="text-[10px] text-slate-500">Normal</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">SpO2</div>
                  <div className="text-base font-bold text-sky-400 mt-1">{patient.vitals.spO2}%</div>
                  <div className="text-[10px] text-slate-500">Oxygen Sat.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">Weight / Height</div>
                  <div className="text-base font-bold text-slate-900 mt-1">{patient.vitals.weight}kg</div>
                  <div className="text-[10px] text-slate-500">{patient.vitals.height} cm</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[10px] text-slate-500">Resp. Rate</div>
                  <div className="text-base font-bold text-purple-600 mt-1">{patient.vitals.respiratoryRate}</div>
                  <div className="text-[10px] text-slate-500">/ min</div>
                </div>
              </div>
            </div>
          )}

          {/* Active Prescriptions Summary */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-teal-400" /> Active Medications
            </h3>
            {patientPrescriptions.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {patientPrescriptions[0].medications.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">{m.medicineName} ({m.dosage})</div>
                      <div className="text-slate-500 mt-0.5">{m.frequency} • {m.duration} • {m.instructions}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-teal-950 text-teal-700 border border-teal-800">
                      Oral
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No active prescriptions issued yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Chronological Timeline */}
      {activeTab === 'timeline' && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-6">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-600" /> Medical Chronology Timeline
          </h3>

          <div className="relative border-l-2 border-slate-200 pl-6 space-y-6 ml-2">
            <div className="relative">
              <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-brand-500 border-4 border-slate-900" />
              <div className="text-xs font-bold text-brand-700">August 13, 2026 • 10:30 AM</div>
              <div className="text-sm font-bold text-slate-900 mt-1">Cardiology Consultation</div>
              <p className="text-xs text-slate-500">Dr. Priya Rao • OPD Room 104</p>
              <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-300">
                Patient presented with mild shortness of breath. ECG normal sinus rhythm. E-prescription RX-2026-01822 issued.
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-amber-500 border-4 border-slate-900" />
              <div className="text-xs font-bold text-amber-400">August 13, 2026 • 10:40 AM</div>
              <div className="text-sm font-bold text-slate-900 mt-1">CBC & Lipid Profile Test Ordered</div>
              <p className="text-xs text-slate-500">Pathology Diagnostics • Order LAB-2026-4821</p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-900" />
              <div className="text-xs font-bold text-emerald-400">March 15, 2025 • 11:15 AM</div>
              <div className="text-sm font-bold text-slate-900 mt-1">Outpatient Registration</div>
              <p className="text-xs text-slate-500">Registered by Front Office Rohan Gupta</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Prescriptions */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          {patientPrescriptions.map((rx) => (
            <div key={rx.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{rx.prescriptionId}</h4>
                  <p className="text-xs text-slate-500">Doctor: {rx.doctorName} • {rx.date}</p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                  rx.dispensedStatus === 'Dispensed' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                }`}>
                  {rx.dispensedStatus}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 uppercase font-semibold">
                    <tr>
                      <th className="p-2.5">Medicine</th>
                      <th className="p-2.5">Dosage</th>
                      <th className="p-2.5">Frequency</th>
                      <th className="p-2.5">Duration</th>
                      <th className="p-2.5">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {rx.medications.map((m, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-bold text-slate-900">{m.medicineName}</td>
                        <td className="p-2.5 text-slate-300">{m.dosage}</td>
                        <td className="p-2.5 font-mono text-brand-700">{m.frequency}</td>
                        <td className="p-2.5 text-slate-300">{m.duration}</td>
                        <td className="p-2.5 text-slate-500">{m.instructions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Laboratory */}
      {activeTab === 'laboratory' && (
        <div className="space-y-4">
          {patientLabs.map((lab) => (
            <div key={lab.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{lab.testName}</h4>
                  <p className="text-xs text-slate-500">{lab.orderId} • Ordered at {lab.orderedAt}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-950 border border-amber-800 text-amber-700">
                  {lab.status}
                </span>
              </div>

              {lab.results && (
                <div className="overflow-x-auto mt-3">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-400 uppercase font-semibold">
                      <tr>
                        <th className="p-2">Parameter</th>
                        <th className="p-2">Result</th>
                        <th className="p-2">Reference Range</th>
                        <th className="p-2">Unit</th>
                        <th className="p-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {lab.results.map((r, i) => (
                        <tr key={i}>
                          <td className="p-2 font-medium text-white">{r.parameter}</td>
                          <td className="p-2 font-bold text-brand-700">{r.result}</td>
                          <td className="p-2 text-slate-500">{r.referenceRange}</td>
                          <td className="p-2 text-slate-500">{r.unit}</td>
                          <td className="p-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              r.status === 'Normal' ? 'bg-emerald-950 text-emerald-700' : 'bg-rose-950 text-rose-700'
                            }`}>
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Billing */}
      {activeTab === 'billing' && (
        <div className="space-y-4">
          {patientBills.map((b) => (
            <div key={b.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{b.billId}</h4>
                  <p className="text-xs text-slate-500">Date: {b.date}</p>
                </div>
                <div className="text-right">
                  <div className="text-base font-black text-slate-900">₹{b.totalPayable.toLocaleString('en-IN')}</div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    b.status === 'Paid' ? 'bg-emerald-950 text-emerald-700' : 'bg-amber-950 text-amber-700'
                  }`}>
                    {b.status} ({b.paymentMethod || 'Pending'})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

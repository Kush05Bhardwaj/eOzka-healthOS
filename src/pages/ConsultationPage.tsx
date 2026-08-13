import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Stethoscope,
  Activity,
  Plus,
  Trash2,
  FileSpreadsheet,
  FlaskConical,
  Save,
  ShieldAlert,
  Calendar,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const ConsultationPage: React.FC = () => {
  const {
    patients,
    selectedPatientId,
    createPrescription,
    orderLabTest,
    setActivePage,
    addToast
  } = useApp();

  const patient = patients.find(p => p.patientId === selectedPatientId || p.id === selectedPatientId) || patients[0];

  // Form States
  const [vitals, setVitals] = useState({
    bp: patient.vitals?.bloodPressure || '128/82',
    hr: patient.vitals?.heartRate || 74,
    temp: patient.vitals?.temperature || 98.6,
    spO2: patient.vitals?.spO2 || 99,
    resp: patient.vitals?.respiratoryRate || 16,
    weight: patient.vitals?.weight || 78,
    height: patient.vitals?.height || 175
  });

  const [chiefComplaint, setChiefComplaint] = useState('Mild chest tightness after evening walks for 3 days');
  const [history, setHistory] = useState('Known hypertensive for 4 years on regular medication.');
  const [assessment, setAssessment] = useState('ECG shows normal sinus rhythm without acute ischemic changes.');
  const [diagnosis, setDiagnosis] = useState('Stable Angina Pectoris (ICD-10 I20.8)');
  const [notes, setNotes] = useState('Advised low sodium diet, avoidance of strenuous physical exertion pending lipid report.');

  // E-Prescription Medication Table State
  const [medications, setMedications] = useState([
    { medicineName: 'Paracetamol 500mg', dosage: '500 mg', frequency: '1-0-1', duration: '3 days', route: 'Oral', instructions: 'After food' },
    { medicineName: 'Atorvastatin 10mg', dosage: '10 mg', frequency: '0-0-1', duration: '30 days', route: 'Oral', instructions: 'After dinner' }
  ]);

  const [newMed, setNewMed] = useState({
    medicineName: 'Ecosprin 75mg',
    dosage: '75 mg',
    frequency: '0-1-0',
    duration: '30 days',
    route: 'Oral',
    instructions: 'After lunch'
  });

  const handleAddMed = () => {
    if (!newMed.medicineName) return;
    setMedications([...medications, newMed]);
  };

  const handleRemoveMed = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleSaveConsultation = () => {
    // 1. Issue Prescription
    createPrescription({
      patientId: patient.patientId,
      patientName: patient.name,
      medications,
      notes
    });

    // 2. Order Lab Tests
    orderLabTest({
      patientId: patient.patientId,
      patientName: patient.name,
      testName: 'Complete Blood Count (CBC)',
      priority: 'Routine'
    });

    addToast('Consultation Saved', `EMR record, e-prescription & lab order generated for ${patient.name}.`);
    setActivePage('patient_profile');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-teal-400" /> Clinical Consultation Workspace
          </h1>
          <p className="text-xs text-slate-400 mt-1">Patient: <strong className="text-slate-900">{patient.name}</strong> ({patient.patientId}) • Blood Group: {patient.bloodGroup}</p>
        </div>

        <button
          onClick={handleSaveConsultation}
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Consultation & Issue E-Rx</span>
        </button>
      </div>

      {/* AI Clinical Decision Support Disclaimer Banner */}
      <div className="p-3 rounded-xl bg-purple-50 border border-purple-800/60 flex items-start gap-3 text-xs text-purple-200">
        <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
        <div>
          <strong>Clinical Decision Support — Demo AI Assistant:</strong>
          <span className="text-slate-300 ml-1">
            For demonstration only. Final clinical decisions, diagnosis, and prescription authoring remain with qualified healthcare professionals.
          </span>
        </div>
      </div>

      {/* Vitals Recording Bar */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-brand-400" /> Patient Vitals
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
          <div>
            <label className="block text-slate-400 text-[10px]">Blood Pressure</label>
            <input
              type="text"
              value={vitals.bp}
              onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-slate-900 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">Heart Rate (bpm)</label>
            <input
              type="number"
              value={vitals.hr}
              onChange={(e) => setVitals({ ...vitals, hr: parseInt(e.target.value) || 70 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-emerald-400 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">Temperature (°F)</label>
            <input
              type="number"
              step="0.1"
              value={vitals.temp}
              onChange={(e) => setVitals({ ...vitals, temp: parseFloat(e.target.value) || 98.6 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-amber-400 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">SpO2 Oxygen (%)</label>
            <input
              type="number"
              value={vitals.spO2}
              onChange={(e) => setVitals({ ...vitals, spO2: parseInt(e.target.value) || 99 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-sky-400 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">Resp. Rate (/min)</label>
            <input
              type="number"
              value={vitals.resp}
              onChange={(e) => setVitals({ ...vitals, resp: parseInt(e.target.value) || 16 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-purple-600 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">Weight (kg)</label>
            <input
              type="number"
              value={vitals.weight}
              onChange={(e) => setVitals({ ...vitals, weight: parseInt(e.target.value) || 75 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-slate-900 text-center"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-[10px]">Height (cm)</label>
            <input
              type="number"
              value={vitals.height}
              onChange={(e) => setVitals({ ...vitals, height: parseInt(e.target.value) || 170 })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-slate-900 text-center"
            />
          </div>
        </div>
      </div>

      {/* Clinical Notes Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3 text-xs">
          <h3 className="font-bold text-slate-900">1. Chief Complaint & History</h3>
          <div>
            <label className="block text-slate-400 mb-1">Chief Complaint *</label>
            <textarea
              rows={2}
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Medical & Surgical History</label>
            <textarea
              rows={2}
              value={history}
              onChange={(e) => setHistory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3 text-xs">
          <h3 className="font-bold text-slate-900">2. Assessment & Clinical Diagnosis</h3>
          <div>
            <label className="block text-slate-400 mb-1">Clinical Observations & ECG</label>
            <textarea
              rows={2}
              value={assessment}
              onChange={(e) => setAssessment(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Primary Diagnosis (ICD-10)</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-white font-semibold focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>
      </div>

      {/* E-Prescription Builder Module */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-teal-400" /> E-Prescription Builder
          </h3>
          <span className="text-xs text-slate-500">{medications.length} Medicines Prescribed</span>
        </div>

        {/* Table of Medications */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Medicine</th>
                <th className="p-3">Dosage</th>
                <th className="p-3">Frequency</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Instructions</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              {medications.map((m, idx) => (
                <tr key={idx}>
                  <td className="p-3 font-bold text-slate-900">{m.medicineName}</td>
                  <td className="p-3">{m.dosage}</td>
                  <td className="p-3 font-mono text-teal-700">{m.frequency}</td>
                  <td className="p-3">{m.duration}</td>
                  <td className="p-3 text-slate-500">{m.instructions}</td>
                  <td className="p-3 text-right">
                    <button onClick={() => handleRemoveMed(idx)} className="text-rose-400 hover:text-rose-700 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Add Form */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
          <input
            type="text"
            placeholder="Medicine Name"
            value={newMed.medicineName}
            onChange={(e) => setNewMed({ ...newMed, medicineName: e.target.value })}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-white"
          />
          <input
            type="text"
            placeholder="Dosage (500mg)"
            value={newMed.dosage}
            onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-white"
          />
          <input
            type="text"
            placeholder="Frequency (1-0-1)"
            value={newMed.frequency}
            onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-white"
          />
          <input
            type="text"
            placeholder="Duration (5 days)"
            value={newMed.duration}
            onChange={(e) => setNewMed({ ...newMed, duration: e.target.value })}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-white"
          />
          <input
            type="text"
            placeholder="Instructions"
            value={newMed.instructions}
            onChange={(e) => setNewMed({ ...newMed, instructions: e.target.value })}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-white"
          />
          <button
            onClick={handleAddMed}
            className="py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold flex items-center justify-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

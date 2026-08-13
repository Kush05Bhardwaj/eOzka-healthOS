import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, User, Calendar, FlaskConical, FileText, Bed, UserCheck } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    patients,
    doctors,
    appointments,
    labOrders,
    bills,
    setSelectedPatientId,
    setActivePage
  } = useApp();

  const [query, setQuery] = useState('');

  if (!isSearchModalOpen) return null;

  const filteredPatients = query.trim()
    ? patients.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.patientId.toLowerCase().includes(query.toLowerCase()) || p.phone.includes(query))
    : patients.slice(0, 3);

  const filteredDoctors = query.trim()
    ? doctors.filter(d => d.name.toLowerCase().includes(query.toLowerCase()) || d.department.toLowerCase().includes(query.toLowerCase()))
    : doctors.slice(0, 3);

  const filteredAppointments = query.trim()
    ? appointments.filter(a => a.patientName.toLowerCase().includes(query.toLowerCase()) || a.appointmentId.toLowerCase().includes(query.toLowerCase()))
    : appointments.slice(0, 2);

  const filteredLabs = query.trim()
    ? labOrders.filter(l => l.patientName.toLowerCase().includes(query.toLowerCase()) || l.orderId.toLowerCase().includes(query.toLowerCase()) || l.testName.toLowerCase().includes(query.toLowerCase()))
    : labOrders.slice(0, 2);

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setActivePage('patient_profile');
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-brand-600 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across patients, doctors, appointments, lab orders, invoices..."
            className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 overflow-y-auto space-y-6">
          {/* Patients Section */}
          {filteredPatients.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-brand-600" /> Patients</span>
                <span className="text-slate-400">{filteredPatients.length} found</span>
              </div>
              <div className="space-y-1">
                {filteredPatients.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPatient(p.patientId)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-left group"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors flex items-center gap-2">
                        {p.name}
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono font-medium">{p.patientId}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {p.age} yrs • {p.gender} • Blood Group {p.bloodGroup} • {p.phone}
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${
                      p.status === 'Admitted' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                      p.status === 'Emergency' ? 'bg-rose-50 border-rose-200 text-rose-700' :
                      'bg-emerald-50 border-emerald-200 text-emerald-700'
                    }`}>
                      {p.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Doctors Section */}
          {filteredDoctors.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5"><UserCheck className="w-3.5 h-3.5 text-teal-600" /> Doctors</span>
              </div>
              <div className="space-y-1">
                {filteredDoctors.map(d => (
                  <div
                    key={d.id}
                    onClick={() => { setActivePage('doctors'); setIsSearchModalOpen(false); }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <img src={d.avatar} alt={d.name} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                      <div>
                        <div className="text-sm font-bold text-slate-900">{d.name}</div>
                        <div className="text-xs text-slate-500">{d.specialization} • {d.department}</div>
                      </div>
                    </div>
                    <span className="text-xs text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-md font-semibold">
                      {d.opdRoom}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appointments */}
          {filteredAppointments.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-purple-600" /> Appointments</span>
              </div>
              <div className="space-y-1">
                {filteredAppointments.map(a => (
                  <div
                    key={a.id}
                    onClick={() => { setActivePage('appointments'); setIsSearchModalOpen(false); }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-left cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{a.patientName} → {a.doctorName}</div>
                      <div className="text-xs text-slate-500">{a.appointmentId} • Token: {a.tokenNo} • {a.date} at {a.time}</div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 border border-purple-200 font-semibold">
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 flex justify-between items-center">
          <span>Press ESC to close</span>
          <span className="font-semibold text-slate-600">eOzka Global Search Engine</span>
        </div>
      </div>
    </div>
  );
};

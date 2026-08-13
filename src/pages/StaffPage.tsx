import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserCheck, UserCog, Plus, ShieldCheck, Stethoscope, Mail, Phone, Calendar } from 'lucide-react';

export const StaffPage: React.FC = () => {
  const { staff, doctors } = useApp();
  const [activeTab, setActiveTab] = useState<'staff' | 'doctors'>('staff');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <UserCog className="w-6 h-6 text-brand-400" /> Hospital Staff & Doctor Roster
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage clinical specialists, nursing officers, lab technicians, and administrative teams</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('staff')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors ${
              activeTab === 'staff' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            All Staff ({staff.length})
          </button>
          <button
            onClick={() => setActiveTab('doctors')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors ${
              activeTab === 'doctors' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Doctors ({doctors.length})
          </button>
        </div>
      </div>

      {activeTab === 'staff' ? (
        /* Staff Roster Table */
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Employee ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Shift</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-800">
                {staff.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-brand-700">{st.employeeId}</td>
                    <td className="p-3 font-semibold text-slate-900">{st.name}</td>
                    <td className="p-3 text-slate-600">{st.category}</td>
                    <td className="p-3">{st.department}</td>
                    <td className="p-3 font-mono text-purple-700">{st.shift}</td>
                    <td className="p-3">{st.phone}</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {st.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Doctors Directory Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
              <div className="flex items-center gap-4">
                <img src={doc.avatar} alt={doc.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-500" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-xs text-brand-600 font-semibold">{doc.specialization}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{doc.department} • Reg: {doc.registrationNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-slate-200 text-slate-700">
                <div>Experience: <strong>{doc.experienceYears} Years</strong></div>
                <div>Rating: <strong className="text-amber-600">★ {doc.rating}</strong></div>
                <div>OPD Room: <strong>{doc.opdRoom}</strong></div>
                <div>Patients Today: <strong>{doc.patientsTodayCount}</strong></div>
              </div>

              <div className="pt-2 flex justify-between items-center text-xs">
                <span className="px-2.5 py-0.5 rounded-full font-bold bg-teal-50 text-teal-700 border border-teal-200">
                  {doc.availabilityStatus}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">DOC ID: {doc.doctorId}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

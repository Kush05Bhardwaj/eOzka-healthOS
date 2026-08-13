import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings, Building2, ShieldCheck, Users, Sliders, Database, Lock } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { addToast } = useApp();

  const [hospitalInfo, setHospitalInfo] = useState({
    name: 'CityCare Multispeciality Hospital',
    location: 'Sector 54, DLF Golf Course Road, Gurugram, Haryana 122002',
    phone: '+91 124 4890 000',
    email: 'info@citycarehospital.org',
    departmentsCount: 12,
    totalBeds: 250,
    doctorsCount: 86,
    staffCount: 420
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Settings Saved', 'Hospital Profile & Security Configurations updated successfully.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-brand-400" /> Hospital System Settings
          </h1>
          <p className="text-xs text-slate-400 mt-1">Configure hospital profile, RBAC permissions, OPD appointments & security policies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Hospital Profile Settings */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Building2 className="w-4 h-4 text-brand-400" /> Hospital Profile & Credentials
          </h3>

          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Hospital Name</label>
              <input
                type="text"
                value={hospitalInfo.name}
                onChange={(e) => setHospitalInfo({ ...hospitalInfo, name: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-bold text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Address & Location</label>
              <input
                type="text"
                value={hospitalInfo.location}
                onChange={(e) => setHospitalInfo({ ...hospitalInfo, location: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={hospitalInfo.phone}
                  onChange={(e) => setHospitalInfo({ ...hospitalInfo, phone: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Support Email</label>
                <input
                  type="text"
                  value={hospitalInfo.email}
                  onChange={(e) => setHospitalInfo({ ...hospitalInfo, email: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 text-center pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Departments</div>
                <div className="text-base font-bold text-brand-700 mt-0.5">{hospitalInfo.departmentsCount}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Total Beds</div>
                <div className="text-base font-bold text-emerald-600 mt-0.5">{hospitalInfo.totalBeds}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Doctors</div>
                <div className="text-base font-bold text-teal-600 mt-0.5">{hospitalInfo.doctorsCount}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500">Staff</div>
                <div className="text-base font-bold text-purple-600 mt-0.5">{hospitalInfo.staffCount}</div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg transition-colors"
            >
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Right Column: Security & Role Config */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-3">
            <Lock className="w-4 h-4 text-purple-600" /> System & Security Controls
          </h3>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900">Role-Based Access Control (RBAC)</div>
                <div className="text-[10px] text-slate-500">Enforce strict page access guards</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">ACTIVE</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900">Automatic Idle Session Timeout</div>
                <div className="text-[10px] text-slate-500">Logout user after 15 mins inactivity</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">15 MINS</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900">Sensitive Patient Data Masking</div>
                <div className="text-[10px] text-slate-500">Mask Aadhaar & phone numbers</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">ENABLED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

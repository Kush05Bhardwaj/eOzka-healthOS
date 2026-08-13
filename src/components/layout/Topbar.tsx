import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Search,
  Plus,
  Bell,
  Building2,
  ChevronDown,
  User,
  Shield,
  Stethoscope,
  FlaskConical,
  Pill,
  Users,
  LogOut,
  Sparkles
} from 'lucide-react';

export const Topbar: React.FC = () => {
  const {
    currentUser,
    switchRole,
    setIsSearchModalOpen,
    setIsQuickActionOpen,
    notifications,
    setActivePage
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read);

  const roles: { role: UserRole; label: string; icon: React.ReactNode }[] = [
    { role: 'admin', label: 'Hospital Admin (Dr. Arjun)', icon: <Shield className="w-3.5 h-3.5 text-blue-600" /> },
    { role: 'doctor', label: 'Doctor (Dr. Priya Rao)', icon: <Stethoscope className="w-3.5 h-3.5 text-teal-600" /> },
    { role: 'nurse', label: 'Nurse (Sister Sunita)', icon: <Users className="w-3.5 h-3.5 text-purple-600" /> },
    { role: 'receptionist', label: 'Receptionist (Rohan)', icon: <User className="w-3.5 h-3.5 text-emerald-600" /> },
    { role: 'lab_staff', label: 'Lab Staff (Dr. Nair)', icon: <FlaskConical className="w-3.5 h-3.5 text-amber-600" /> },
    { role: 'pharmacist', label: 'Pharmacist (Anjali)', icon: <Pill className="w-3.5 h-3.5 text-sky-600" /> },
    { role: 'patient', label: 'Patient Portal (Rahul)', icon: <User className="w-3.5 h-3.5 text-rose-600" /> },
    { role: 'super_admin', label: 'Super Administrator', icon: <Shield className="w-3.5 h-3.5 text-amber-600" /> }
  ];

  return (
    <header className="h-16 bg-white/90 border-b border-slate-200 px-6 flex items-center justify-between z-20 backdrop-blur-md sticky top-0 shadow-xs">
      {/* Search Input Trigger */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl bg-slate-100/70 border border-slate-200 text-slate-500 text-xs hover:bg-slate-100 hover:border-slate-300 transition-colors text-left group"
        >
          <Search className="w-4 h-4 text-brand-600 group-hover:scale-110 transition-transform" />
          <span className="flex-1 truncate">Search patients, doctors, appointments, lab tests...</span>
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-white border border-slate-300 rounded text-slate-500 shadow-xs">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Hospital Branch Selector */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-700 font-medium">
          <Building2 className="w-3.5 h-3.5 text-brand-600" />
          <span>CityCare Multispeciality</span>
          <span className="text-[10px] text-slate-500">• Gurugram</span>
        </div>

        {/* Quick Action Button */}
        <button
          onClick={() => setIsQuickActionOpen(true)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Quick Action</span>
        </button>

        {/* Persona / Role Switcher Pill */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs text-slate-800 font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="capitalize truncate max-w-[120px]">{currentUser.role.replace('_', ' ')}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in duration-150">
              <div className="px-3 py-2 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Switch Persona / Role
              </div>
              <div className="py-1 space-y-0.5">
                {roles.map(r => (
                  <button
                    key={r.role}
                    onClick={() => {
                      switchRole(r.role);
                      setRoleMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-left transition-colors ${
                      currentUser.role === r.role
                        ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {r.icon}
                    <span className="flex-1 truncate">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Icon */}
        <div className="relative">
          <button
            onClick={() => setNotifMenuOpen(!notifMenuOpen)}
            className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            )}
          </button>

          {notifMenuOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                <span className="text-xs font-bold text-slate-900">Notifications ({unreadNotifs.length})</span>
                <button
                  onClick={() => { setActivePage('notifications'); setNotifMenuOpen(false); }}
                  className="text-[11px] text-brand-600 hover:underline font-semibold"
                >
                  View All
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.slice(0, 4).map(n => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="font-bold text-slate-900 flex justify-between">
                      <span className="truncate">{n.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{n.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-snug">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div
          onClick={() => setActivePage('patient_portal')}
          className="flex items-center gap-2.5 pl-2 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full object-cover border-2 border-brand-500 shadow-xs"
          />
        </div>
      </div>
    </header>
  );
};

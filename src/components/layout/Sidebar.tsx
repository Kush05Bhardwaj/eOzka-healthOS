import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Clock,
  UserCheck,
  BedDouble,
  AlertOctagon,
  FileText,
  FlaskConical,
  Pill,
  CreditCard,
  ShieldCheck,
  Grid,
  UserCog,
  BarChart3,
  Bell,
  History,
  Settings,
  HelpCircle,
  Building2,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bot,
  Stethoscope,
  User as UserIcon
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    currentUser,
    notifications,
    emergencyCases,
    labOrders,
    setIsAiAssistantOpen
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read).length;
  const activeEmergencies = emergencyCases.filter(e => e.status !== 'Discharged').length;
  const pendingLabs = labOrders.filter(l => l.status === 'Ordered' || l.status === 'Processing').length;

  // Master list of navigation items
  const allNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, roles: ['admin', 'super_admin', 'nurse', 'receptionist', 'lab_staff', 'pharmacist'] },
    { id: 'doctor_dashboard', label: 'Doctor Hub', icon: <Stethoscope className="w-4 h-4 text-teal-600" />, roles: ['doctor'] },
    { id: 'patient_portal', label: 'Patient Portal', icon: <UserIcon className="w-4 h-4 text-brand-600" />, roles: ['patient'] },
    { id: 'patients', label: 'Patients', icon: <Users className="w-4 h-4" />, roles: ['admin', 'super_admin', 'doctor', 'nurse', 'receptionist', 'lab_staff'] },
    { id: 'appointments', label: 'Appointments', icon: <Calendar className="w-4 h-4" />, roles: ['admin', 'super_admin', 'doctor', 'receptionist', 'patient'] },
    { id: 'opd_queue', label: 'OPD Queue', icon: <Clock className="w-4 h-4" />, roles: ['admin', 'super_admin', 'doctor', 'nurse', 'receptionist'] },
    { id: 'consultation', label: 'Clinical Workspace', icon: <Stethoscope className="w-4 h-4 text-teal-600" />, roles: ['doctor'] },
    { id: 'doctors', label: 'Doctors', icon: <UserCheck className="w-4 h-4" />, roles: ['admin', 'super_admin'] },
    { id: 'admissions', label: 'IPD / Admissions', icon: <BedDouble className="w-4 h-4" />, roles: ['admin', 'super_admin', 'nurse', 'doctor'] },
    {
      id: 'emergency',
      label: 'Emergency',
      icon: <AlertOctagon className="w-4 h-4 text-rose-600" />,
      badge: activeEmergencies > 0 ? activeEmergencies : undefined,
      badgeColor: 'bg-rose-600 text-white',
      roles: ['admin', 'super_admin', 'doctor', 'nurse']
    },
    { id: 'medical_records', label: 'Medical Records', icon: <FileText className="w-4 h-4" />, roles: ['admin', 'super_admin', 'doctor', 'nurse', 'patient'] },
    {
      id: 'laboratory',
      label: 'Laboratory',
      icon: <FlaskConical className="w-4 h-4" />,
      badge: pendingLabs > 0 ? pendingLabs : undefined,
      badgeColor: 'bg-amber-500 text-white font-bold',
      roles: ['admin', 'super_admin', 'doctor', 'lab_staff']
    },
    { id: 'pharmacy', label: 'Pharmacy', icon: <Pill className="w-4 h-4" />, roles: ['admin', 'super_admin', 'doctor', 'pharmacist'] },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-4 h-4" />, roles: ['admin', 'super_admin', 'receptionist', 'patient'] },
    { id: 'insurance', label: 'Insurance', icon: <ShieldCheck className="w-4 h-4" />, roles: ['admin', 'super_admin', 'receptionist'] },
    { id: 'beds', label: 'Beds Management', icon: <Grid className="w-4 h-4" />, roles: ['admin', 'super_admin', 'nurse', 'doctor'] },
    { id: 'staff', label: 'Staff Roster', icon: <UserCog className="w-4 h-4" />, roles: ['admin', 'super_admin'] },
    { id: 'reports', label: 'Reports & Analytics', icon: <BarChart3 className="w-4 h-4" />, roles: ['admin', 'super_admin'] },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="w-4 h-4" />,
      badge: unreadNotifs > 0 ? unreadNotifs : undefined,
      badgeColor: 'bg-brand-600 text-white',
      roles: ['admin', 'super_admin', 'doctor', 'nurse', 'receptionist', 'lab_staff', 'pharmacist', 'patient']
    },
    { id: 'audit_log', label: 'Audit Log', icon: <History className="w-4 h-4" />, roles: ['admin', 'super_admin'] },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, roles: ['admin', 'super_admin'] }
  ];

  // Filter items based on active role
  const roleNavItems = allNavItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <aside
      className={`relative flex flex-col h-screen bg-white border-r border-slate-200 shadow-sm transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100">
        {!collapsed ? (
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActivePage(currentUser.role === 'patient' ? 'patient_portal' : currentUser.role === 'doctor' ? 'doctor_dashboard' : 'dashboard')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-teal-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-brand-500/20">
              eÖ
            </div>
            <div>
              <div className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1">
                eOzka <span className="text-brand-600 font-semibold text-xs px-1.5 py-0.5 rounded bg-brand-50 border border-brand-200">HealthOS</span>
              </div>
              <div className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">Hospital Operational Layer</div>
            </div>
          </div>
        ) : (
          <div
            onClick={() => setActivePage(currentUser.role === 'patient' ? 'patient_portal' : currentUser.role === 'doctor' ? 'doctor_dashboard' : 'dashboard')}
            className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-tr from-brand-600 to-teal-500 flex items-center justify-center text-white font-black text-xl shadow-md cursor-pointer"
          >
            eÖ
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* AI Assistant Trigger Chip */}
      {!collapsed && (
        <div className="p-3 mx-3 my-2 rounded-xl bg-gradient-to-r from-purple-50 via-slate-50 to-brand-50 border border-purple-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold text-slate-800">Health Intelligence</span>
          </div>
          <button
            onClick={() => setIsAiAssistantOpen(true)}
            className="text-[10px] bg-purple-600 hover:bg-purple-700 text-white font-semibold px-2 py-1 rounded-md transition-colors shadow-sm"
          >
            Ask AI
          </button>
        </div>
      )}

      {/* Role Badge Indicator */}
      {!collapsed && (
        <div className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
          <span>Role View</span>
          <span className="text-brand-600 capitalize font-mono">{currentUser.role.replace('_', ' ')}</span>
        </div>
      )}

      {/* Navigation Links */}
      <div className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {roleNavItems.map(item => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-brand-50 text-brand-700 font-bold border border-brand-200 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span className={`transition-colors ${isActive ? 'text-brand-600' : 'text-slate-500 group-hover:text-slate-900'}`}>
                {item.icon}
              </span>

              {!collapsed && <span className="truncate">{item.label}</span>}

              {!collapsed && item.badge !== undefined && (
                <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full font-bold ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer / Hospital Selector & User Info */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-2">
        {!collapsed && (
          <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 truncate">
              <Building2 className="w-4 h-4 text-brand-600 shrink-0" />
              <div className="truncate">
                <div className="text-[11px] font-bold text-slate-800 truncate">CityCare Multispeciality</div>
                <div className="text-[10px] text-slate-500">Gurugram • 250 Beds</div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-slate-300 shrink-0"
            />
            {!collapsed && (
              <div className="truncate">
                <div className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</div>
                <div className="text-[10px] text-brand-600 font-medium capitalize truncate">{currentUser.title}</div>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={() => setActivePage('login')}
              className="p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
              title="Logout / Switch User"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

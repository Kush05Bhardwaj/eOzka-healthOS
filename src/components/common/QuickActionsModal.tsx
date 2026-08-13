import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  UserPlus,
  CalendarPlus,
  BedDouble,
  FileSpreadsheet,
  FlaskConical,
  Receipt,
  UserCheck,
  ShieldPlus,
  X
} from 'lucide-react';

export const QuickActionsModal: React.FC = () => {
  const { isQuickActionOpen, setIsQuickActionOpen, setActivePage, addToast } = useApp();

  if (!isQuickActionOpen) return null;

  const actions = [
    {
      icon: <UserPlus className="w-5 h-5 text-brand-600" />,
      title: 'Register Patient',
      desc: 'Create new outpatient record & ID',
      page: 'patients',
      color: 'hover:border-brand-300 hover:bg-brand-50/50'
    },
    {
      icon: <CalendarPlus className="w-5 h-5 text-purple-600" />,
      title: 'Book Appointment',
      desc: 'Schedule OPD consultation & issue token',
      page: 'appointments',
      color: 'hover:border-purple-300 hover:bg-purple-50/50'
    },
    {
      icon: <BedDouble className="w-5 h-5 text-emerald-600" />,
      title: 'Admit Patient',
      desc: 'IPD admission & bed grid allocation',
      page: 'admissions',
      color: 'hover:border-emerald-300 hover:bg-emerald-50/50'
    },
    {
      icon: <FileSpreadsheet className="w-5 h-5 text-teal-600" />,
      title: 'Create Prescription',
      desc: 'Open consultation e-rx builder',
      page: 'consultation',
      color: 'hover:border-teal-300 hover:bg-teal-50/50'
    },
    {
      icon: <FlaskConical className="w-5 h-5 text-amber-600" />,
      title: 'Order Lab Test',
      desc: 'Order CBC, Lipid, or Diagnostics',
      page: 'laboratory',
      color: 'hover:border-amber-300 hover:bg-amber-50/50'
    },
    {
      icon: <Receipt className="w-5 h-5 text-rose-600" />,
      title: 'Create Invoice',
      desc: 'Generate OPD/IPD bill & GST receipt',
      page: 'billing',
      color: 'hover:border-rose-300 hover:bg-rose-50/50'
    },
    {
      icon: <UserCheck className="w-5 h-5 text-indigo-600" />,
      title: 'Add Doctor',
      desc: 'Onboard specialist & set OPD schedule',
      page: 'doctors',
      color: 'hover:border-indigo-300 hover:bg-indigo-50/50'
    },
    {
      icon: <ShieldPlus className="w-5 h-5 text-sky-600" />,
      title: 'Emergency Admission',
      desc: 'High priority trauma & ICU bed alert',
      page: 'emergency',
      color: 'hover:border-sky-300 hover:bg-sky-50/50'
    }
  ];

  const handleActionClick = (page: string, title: string) => {
    setActivePage(page);
    setIsQuickActionOpen(false);
    addToast('Quick Action Selected', `Navigated to ${title} workspace.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="text-brand-600 font-serif">⚡</span> Global Quick Actions
            </h3>
            <p className="text-xs text-slate-500">Perform high-frequency hospital tasks immediately from anywhere</p>
          </div>
          <button
            onClick={() => setIsQuickActionOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((act, i) => (
            <button
              key={i}
              onClick={() => handleActionClick(act.page, act.title)}
              className={`flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/50 text-left transition-all duration-200 ${act.color} group`}
            >
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 group-hover:scale-105 transition-transform shadow-xs">
                {act.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                  {act.title}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{act.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

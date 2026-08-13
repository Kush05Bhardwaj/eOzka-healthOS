import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, CheckCircle2, AlertOctagon, FlaskConical, Calendar, CreditCard } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-brand-400" /> Notifications & Telemetry Center
          </h1>
          <p className="text-xs text-slate-400 mt-1">Real-time alerts for critical lab values, emergency arrivals, and appointments</p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markNotificationRead(n.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              n.read ? 'bg-slate-50/60 border-slate-200' : 'bg-slate-900 border-brand-500/40 shadow-lg'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-xs">{n.title}</span>
                {!n.read && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand-600 text-white font-bold">UNREAD</span>
                )}
              </div>
              <span className="text-[10px] text-slate-500">{n.timestamp}</span>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

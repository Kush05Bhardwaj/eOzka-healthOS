import React from 'react';
import { useApp } from '../context/AppContext';
import { History, ShieldCheck, Lock } from 'lucide-react';

export const AuditLogPage: React.FC = () => {
  const { auditLogs } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <History className="w-6 h-6 text-brand-400" /> Compliance Audit Trail Log
          </h1>
          <p className="text-xs text-slate-400 mt-1">Immutable security log tracking system actions, record mutations, and role access</p>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-emerald-950 text-emerald-700 border border-emerald-800 font-mono font-bold">
          NABH & HIPAA Compliant Audit Trail
        </span>
      </div>

      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Timestamp</th>
                <th className="p-3">User / Persona</th>
                <th className="p-3">Role</th>
                <th className="p-3">Action Executed</th>
                <th className="p-3">Module</th>
                <th className="p-3">Target Record</th>
                <th className="p-3">IP Address</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-slate-800">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                  <td className="p-3 font-bold text-slate-900">{log.user}</td>
                  <td className="p-3 font-mono text-brand-700 capitalize">{log.role.replace('_', ' ')}</td>
                  <td className="p-3 font-medium text-slate-200">{log.action}</td>
                  <td className="p-3 text-slate-500">{log.module}</td>
                  <td className="p-3 font-mono text-purple-700">{log.record}</td>
                  <td className="p-3 font-mono text-slate-500">{log.ipAddress}</td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-700 border border-emerald-800">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

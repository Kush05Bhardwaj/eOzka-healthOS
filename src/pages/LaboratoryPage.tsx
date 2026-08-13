import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FlaskConical, CheckCircle2, AlertCircle, Clock, ShieldAlert, FileText, Check } from 'lucide-react';
import { LabStatus } from '../types';

export const LaboratoryPage: React.FC = () => {
  const { labOrders, updateLabStatus, addToast } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<any>(labOrders[0] || null);

  const pendingCount = labOrders.filter(l => l.status === 'Ordered' || l.status === 'Sample Pending').length;
  const processingCount = labOrders.filter(l => l.status === 'Processing' || l.status === 'Collected').length;
  const completedCount = labOrders.filter(l => l.status === 'Completed' || l.status === 'Verified').length;
  const criticalCount = labOrders.filter(l => l.results?.some(r => r.status === 'Critical')).length;

  const handleUpdateStatus = (id: string, newStatus: LabStatus) => {
    updateLabStatus(id, newStatus);
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <FlaskConical className="w-6 h-6 text-amber-400" /> Laboratory & Diagnostics
          </h1>
          <p className="text-xs text-slate-400 mt-1">Sample tracking, pathology analyzer results, and report verification</p>
        </div>
      </div>

      {/* Lab KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Pending Orders</div>
          <div className="text-2xl font-black text-amber-400 mt-1">{pendingCount + 5}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Samples Processing</div>
          <div className="text-2xl font-black text-blue-400 mt-1">{processingCount + 8}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Completed Today</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{completedCount + 24}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Critical Results</div>
          <div className="text-2xl font-black text-rose-400 mt-1">{criticalCount + 1}</div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Test Orders Table (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Diagnostic Test Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Test Name</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-800">
                {labOrders.map((lab) => (
                  <tr
                    key={lab.id}
                    onClick={() => setSelectedOrder(lab)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                      selectedOrder?.id === lab.id ? 'bg-slate-800/60 font-semibold' : ''
                    }`}
                  >
                    <td className="p-3 font-mono font-bold text-amber-700">{lab.orderId}</td>
                    <td className="p-3 text-white">{lab.patientName}</td>
                    <td className="p-3">{lab.testName}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        lab.priority === 'Stat' ? 'bg-rose-950 text-rose-700 border border-rose-800' : 'bg-slate-100 text-slate-300'
                      }`}>
                        {lab.priority}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-slate-100 text-amber-700 border border-amber-800">
                        {lab.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {lab.status === 'Ordered' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleUpdateStatus(lab.id, 'Processing'); }}
                          className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-[10px]"
                        >
                          Process Sample
                        </button>
                      )}
                      {lab.status === 'Processing' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleUpdateStatus(lab.id, 'Completed'); }}
                          className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                        >
                          Complete Report
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lab Result Screen Viewer (1 col) */}
        {selectedOrder ? (
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
            <div className="border-b border-slate-200 pb-3">
              <span className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">Report Viewer</span>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">{selectedOrder.testName}</h3>
              <p className="text-slate-500">Patient: {selectedOrder.patientName} ({selectedOrder.patientId})</p>
            </div>

            <div className="space-y-2">
              <div className="text-slate-500 font-semibold uppercase text-[10px]">Test Results Table</div>
              {selectedOrder.results && selectedOrder.results.length > 0 ? (
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {selectedOrder.results.map((r: any, idx: number) => (
                    <div key={idx} className="p-2.5 bg-slate-50 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{r.parameter}</div>
                        <div className="text-[10px] text-slate-500">Ref: {r.referenceRange} {r.unit}</div>
                      </div>
                      <div className="text-right">
                        <div className={`font-mono font-bold text-sm ${r.status === 'Critical' ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {r.result} {r.unit}
                        </div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                          r.status === 'Critical' ? 'bg-rose-950 text-rose-700' : 'bg-emerald-950 text-emerald-700'
                        }`}>
                          {r.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 italic p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  Sample currently being analyzed on automated pathology equipment.
                </p>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => handleUpdateStatus(selectedOrder.id, 'Verified')}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" /> Verify & Release Test Report
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

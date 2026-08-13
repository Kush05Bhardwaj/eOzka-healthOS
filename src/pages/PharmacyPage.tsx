import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Pill, CheckCircle2, AlertTriangle, Package, Search } from 'lucide-react';

export const PharmacyPage: React.FC = () => {
  const { prescriptions, inventory, dispenseMedication, addToast } = useApp();
  const [rxFilter, setRxFilter] = useState('');

  const pendingRx = prescriptions.filter(p => p.dispensedStatus === 'Pending');
  const dispensedRx = prescriptions.filter(p => p.dispensedStatus === 'Dispensed');
  const lowStockCount = inventory.filter(i => i.status === 'Low Stock' || i.stock < i.reorderLevel).length;

  const handleDispense = (rxId: string) => {
    dispenseMedication(rxId);
    addToast('Medications Dispensed', `Prescription ${rxId} completed & inventory updated.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Pill className="w-6 h-6 text-sky-400" /> Hospital Pharmacy & Inventory
          </h1>
          <p className="text-xs text-slate-400 mt-1">Prescription-linked medicine dispensing and real-time stock batch management</p>
        </div>
      </div>

      {/* Pharmacy KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Today's Prescriptions</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{prescriptions.length + 38}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Dispensed</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">{dispensedRx.length + 32}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Pending Dispense</div>
          <div className="text-2xl font-black text-amber-400 mt-1">{pendingRx.length + 6}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Low Stock Items</div>
          <div className="text-2xl font-black text-rose-400 mt-1">{lowStockCount}</div>
        </div>
      </div>

      {/* Main Grid: Pending Prescriptions Dispenser + Inventory Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dispensing Module (1 col) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Pill className="w-4 h-4 text-sky-400" /> Pending Dispense Queue
          </h3>

          <div className="space-y-3">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <div className="font-bold text-slate-900 text-xs">{rx.prescriptionId}</div>
                    <div className="text-[10px] text-slate-500">Patient: {rx.patientName}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    rx.dispensedStatus === 'Dispensed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {rx.dispensedStatus}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-slate-700">
                  {rx.medications.map((m, i) => (
                    <div key={i} className="flex justify-between text-[11px]">
                      <span>{m.medicineName} ({m.dosage})</span>
                      <span className="font-mono text-slate-500">{m.frequency}</span>
                    </div>
                  ))}
                </div>

                {rx.dispensedStatus !== 'Dispensed' && (
                  <button
                    onClick={() => handleDispense(rx.id)}
                    className="w-full py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-colors"
                  >
                    Dispense Medication
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Medicine Inventory Table (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-brand-400" /> Pharmaceutical Stock Inventory
            </h3>
            <span className="text-xs text-slate-400 font-mono">{inventory.length} Tracked Batches</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Medicine</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Batch</th>
                  <th className="p-3">Stock Level</th>
                  <th className="p-3">Expiry</th>
                  <th className="p-3">Price/Unit</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-800">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">{item.name}</td>
                    <td className="p-3">{item.category}</td>
                    <td className="p-3 font-mono text-slate-500">{item.batchNo}</td>
                    <td className="p-3 font-mono font-bold text-brand-700">{item.stock} units</td>
                    <td className="p-3 text-slate-500">{item.expiryDate}</td>
                    <td className="p-3 font-mono">₹{item.pricePerUnit}</td>
                    <td className="p-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        item.status === 'Low Stock' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

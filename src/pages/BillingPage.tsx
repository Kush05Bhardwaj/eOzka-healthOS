import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, QrCode, CheckCircle2, Receipt, Plus, DollarSign, X } from 'lucide-react';

export const BillingPage: React.FC = () => {
  const { bills, generateBill, payBill, patients } = useApp();
  const [selectedBillForPayment, setSelectedBillForPayment] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'UPI' | 'Insurance'>('UPI');
  const [isCreateBillOpen, setIsCreateBillOpen] = useState(false);

  // New Bill Form State
  const [newBillData, setNewBillData] = useState({
    patientId: 'PT-2026-001284',
    patientName: 'Rahul Sharma',
    subtotal: 2450
  });

  const totalRevenue = bills.reduce((acc, b) => acc + (b.status === 'Paid' ? b.totalPayable : b.amountPaid), 0) + 185000;
  const pendingRevenue = bills.reduce((acc, b) => acc + b.dueAmount, 0) + 45000;

  const handlePay = () => {
    if (!selectedBillForPayment) return;
    payBill(selectedBillForPayment.id, paymentMethod);
    setSelectedBillForPayment(null);
  };

  const handleCreateBillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateBill({
      patientId: newBillData.patientId,
      patientName: newBillData.patientName,
      subtotal: newBillData.subtotal
    });
    setIsCreateBillOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-emerald-600" /> Revenue & Patient Billing
          </h1>
          <p className="text-xs text-slate-400 mt-1">Itemized billing receipts, GST calculation, and instant UPI/Card settlements</p>
        </div>

        <button
          onClick={() => setIsCreateBillOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-lg shadow-brand-600/30 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Generate New Invoice</span>
        </button>
      </div>

      {/* Billing KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Today's Revenue</div>
          <div className="text-2xl font-black text-emerald-600 mt-1">₹{totalRevenue.toLocaleString('en-IN')}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Pending Due Invoices</div>
          <div className="text-2xl font-black text-amber-600 mt-1">₹{pendingRevenue.toLocaleString('en-IN')}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Insurance TPA Claims</div>
          <div className="text-2xl font-black text-purple-600 mt-1">₹3.10L</div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <div className="text-xs text-slate-500">Settled Invoices Today</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{bills.filter(b => b.status === 'Paid').length + 28}</div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Hospital Invoices & Receipts</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Invoice No</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Date</th>
                <th className="p-3">Subtotal</th>
                <th className="p-3">GST / Tax</th>
                <th className="p-3">Total Payable</th>
                <th className="p-3">Payment Method</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 text-slate-800">
              {bills.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-bold text-emerald-400">{b.billId}</td>
                  <td className="p-3 font-semibold text-slate-900">
                    {b.patientName}
                    <div className="text-[10px] text-slate-400 font-normal">ID: {b.patientId}</div>
                  </td>
                  <td className="p-3 text-slate-500">{b.date}</td>
                  <td className="p-3 font-mono">₹{b.subtotal.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-mono text-slate-500">₹{b.tax.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-mono font-extrabold text-slate-900">₹{b.totalPayable.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-mono text-brand-700">{b.paymentMethod || '—'}</td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      b.status === 'Paid' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-amber-50 border-amber-200 text-amber-700'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {b.status !== 'Paid' ? (
                      <button
                        onClick={() => setSelectedBillForPayment(b)}
                        className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-md transition-colors"
                      >
                        Process Payment
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-500 italic">Paid Receipt Issued</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulated UPI / Payment Modal */}
      {selectedBillForPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <QrCode className="w-5 h-5 text-emerald-400" /> Payment Settlement Gateway
              </h3>
              <button onClick={() => setSelectedBillForPayment(null)} className="p-1 text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-center">
              <div className="text-slate-500">Total Invoice Amount</div>
              <div className="text-3xl font-black text-emerald-400">
                ₹{selectedBillForPayment.totalPayable.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500">Invoice: {selectedBillForPayment.billId} • Patient: {selectedBillForPayment.patientName}</div>
            </div>

            {/* Select Method */}
            <div className="space-y-1.5">
              <label className="block text-slate-300 font-semibold">Payment Mode</label>
              <div className="grid grid-cols-4 gap-2">
                {(['UPI', 'Card', 'Cash', 'Insurance'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                      paymentMethod === m ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-50 text-slate-300 border-slate-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated UPI QR Code */}
            {paymentMethod === 'UPI' && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <div className="w-32 h-32 mx-auto bg-white p-2 rounded-xl flex items-center justify-center">
                  <div className="w-full h-full border-4 border-slate-950 bg-slate-900 rounded flex items-center justify-center text-emerald-400 font-mono font-bold text-xs">
                    UPI QR CODE
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">Scan via BHIM UPI, PhonePe, Paytm, or GPay</div>
              </div>
            )}

            <button
              onClick={handlePay}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg transition-colors"
            >
              Confirm & Complete Payment (₹{selectedBillForPayment.totalPayable.toLocaleString('en-IN')})
            </button>
          </div>
        </div>
      )}

      {/* Generate Bill Modal */}
      {isCreateBillOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-400" /> Create Patient Invoice
              </h3>
              <button onClick={() => setIsCreateBillOpen(false)} className="p-1 text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBillSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Select Patient</label>
                <select
                  value={newBillData.patientId}
                  onChange={(e) => {
                    const pt = patients.find(p => p.patientId === e.target.value);
                    setNewBillData({ ...newBillData, patientId: e.target.value, patientName: pt?.name || 'Patient' });
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.patientId}>
                      {p.name} ({p.patientId})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Service Subtotal Amount (₹)</label>
                <input
                  type="number"
                  value={newBillData.subtotal}
                  onChange={(e) => setNewBillData({ ...newBillData, subtotal: parseFloat(e.target.value) || 1000 })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white font-mono font-bold"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-400 space-y-1">
                <div className="flex justify-between"><span>Subtotal:</span><span>₹{newBillData.subtotal}</span></div>
                <div className="flex justify-between"><span>GST (5%):</span><span>₹{newBillData.subtotal * 0.05}</span></div>
                <div className="flex justify-between font-bold text-slate-900 pt-1 border-t border-slate-900">
                  <span>Total Bill Amount:</span>
                  <span className="text-emerald-600">₹{newBillData.subtotal * 1.05}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold shadow-lg"
              >
                Generate Bill
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

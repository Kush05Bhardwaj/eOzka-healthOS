import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Filter,
  CheckCircle2,
  X,
  UserCheck,
  CreditCard,
  Building2
} from 'lucide-react';

export const AppointmentsPage: React.FC = () => {
  const { appointments, bookAppointment, checkInAppointment, setSelectedPatientId, setActivePage } = useApp();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState<any>(null);

  // Form State
  const [form, setForm] = useState({
    patientName: 'Rahul Sharma',
    patientId: 'PT-2026-001284',
    doctorName: 'Dr. Priya Rao',
    department: 'Cardiology',
    type: 'Follow-up' as any,
    date: '2026-08-13',
    time: '10:30 AM',
    reason: 'Post-ECG Routine Checkup',
    paymentType: 'UPI' as any
  });

  const filteredAppointments = appointments.filter(a => {
    return statusFilter === 'All' || a.status === statusFilter;
  });

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const createdApt = bookAppointment({
      patientName: form.patientName,
      patientId: form.patientId,
      doctorName: form.doctorName,
      department: form.department,
      type: form.type,
      date: form.date,
      time: form.time,
      reason: form.reason,
      paymentType: form.paymentType
    });

    setIsBookModalOpen(false);
    setConfirmationModal(createdApt);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-brand-400" /> Appointment Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">Schedule consultations, manage OPD queues, and confirm token bookings</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                viewMode === 'calendar' ? 'bg-brand-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Calendar
            </button>
          </div>

          <button
            onClick={() => setIsBookModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-lg shadow-brand-600/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-300">Filter Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-300 rounded-xl px-3 py-1.5 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Checked In">Checked In</option>
            <option value="In Consultation">In Consultation</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <button
          onClick={() => setActivePage('opd_queue')}
          className="text-xs text-brand-400 hover:underline flex items-center gap-1 font-semibold"
        >
          View Live OPD Queue →
        </button>
      </div>

      {/* Appointments List View */}
      {viewMode === 'list' ? (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Appointment ID</th>
                  <th className="p-3">Token</th>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Doctor / Dept</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-800">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-brand-700">{apt.appointmentId}</td>
                    <td className="p-3 font-bold text-purple-700">{apt.tokenNo}</td>
                    <td className="p-3 font-semibold text-slate-900">
                      <button
                        onClick={() => { setSelectedPatientId(apt.patientId); setActivePage('patient_profile'); }}
                        className="hover:text-brand-600 text-left"
                      >
                        {apt.patientName}
                      </button>
                      <div className="text-[10px] text-slate-400 font-normal">ID: {apt.patientId}</div>
                    </td>
                    <td className="p-3">
                      <div>{apt.doctorName}</div>
                      <div className="text-[10px] text-slate-500">{apt.department}</div>
                    </td>
                    <td className="p-3 font-mono text-brand-700">{apt.time}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-300 text-[10px]">
                        {apt.type}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                        apt.status === 'Checked In' ? 'bg-purple-50 border-purple-200 text-purple-700' :
                        apt.status === 'In Consultation' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                        apt.status === 'Completed' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                        'bg-slate-100 border-slate-300 text-slate-300'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {apt.status === 'Scheduled' && (
                        <button
                          onClick={() => checkInAppointment(apt.id)}
                          className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-[10px] transition-colors"
                        >
                          Check In
                        </button>
                      )}
                      {apt.status === 'Checked In' && (
                        <button
                          onClick={() => setActivePage('consultation')}
                          className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-semibold text-[10px] transition-colors"
                        >
                          Open Consultation
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Calendar Grid View */
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4 text-xs">
          <div className="flex items-center justify-between text-white font-bold text-sm">
            <span>August 2026 Schedule</span>
            <span>CityCare OPD Block A & B</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-slate-400 font-semibold uppercase text-[10px]">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 31 }).map((_, i) => {
              const day = i + 1;
              const isToday = day === 13;
              return (
                <div
                  key={day}
                  className={`p-3 rounded-xl border min-h-[90px] text-left flex flex-col justify-between ${
                    isToday ? 'bg-brand-950/80 border-brand-500/60 shadow-lg' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className={`font-bold text-xs ${isToday ? 'text-brand-700' : 'text-slate-400'}`}>{day} Aug</span>
                  {isToday && (
                    <div className="mt-2 space-y-1">
                      <div className="px-1.5 py-0.5 rounded bg-brand-600 text-white text-[9px] truncate font-semibold">
                        42 Appointments
                      </div>
                      <div className="px-1.5 py-0.5 rounded bg-purple-900 text-purple-200 text-[9px] truncate">
                        C-024 Rahul Sharma
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Book Appointment Modal */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-brand-400" /> Book OPD Consultation
              </h3>
              <button onClick={() => setIsBookModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Patient Name *</label>
                <input
                  type="text"
                  required
                  value={form.patientName}
                  onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Doctor</label>
                  <select
                    value={form.doctorName}
                    onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Dr. Priya Rao">Dr. Priya Rao (Cardiology)</option>
                    <option value="Dr. Rajesh Iyer">Dr. Rajesh Iyer (Orthopedics)</option>
                    <option value="Dr. Sunita Kulkarni">Dr. Sunita Kulkarni (Neurology)</option>
                    <option value="Dr. Amitav Banerjee">Dr. Amitav Banerjee (Gen Med)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Department</label>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Appointment Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="New Consultation">New Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Procedure">Procedure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time Slot</label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reason for Visit</label>
                <input
                  type="text"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Appointment Confirmed!</h3>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-left space-y-1.5 text-slate-300">
              <div><strong className="text-slate-900">Token No:</strong> <span className="text-purple-700 font-mono font-bold text-sm">{confirmationModal.tokenNo}</span></div>
              <div><strong className="text-slate-900">Patient:</strong> {confirmationModal.patientName} ({confirmationModal.patientId})</div>
              <div><strong className="text-slate-900">Doctor:</strong> {confirmationModal.doctorName}</div>
              <div><strong className="text-slate-900">Time:</strong> Today at {confirmationModal.time}</div>
            </div>
            <button
              onClick={() => setConfirmationModal(null)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

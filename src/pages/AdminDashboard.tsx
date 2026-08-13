import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  Calendar,
  BedDouble,
  Grid,
  AlertOctagon,
  FlaskConical,
  CreditCard,
  UserCheck,
  TrendingUp,
  TrendingDown,
  Clock,
  ArrowUpRight,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    appointments,
    emergencyCases,
    beds,
    labOrders,
    patients,
    setActivePage,
    setSelectedPatientId,
    checkInAppointment,
    setIsAiAssistantOpen
  } = useApp();

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '3m' | '1y'>('7d');

  // Chart 1: Patient Volume (Last 7 Days)
  const volumeData = [
    { day: '07 Aug', OPD: 160, IPD: 24, Emergency: 14 },
    { day: '08 Aug', OPD: 185, IPD: 28, Emergency: 11 },
    { day: '09 Aug', OPD: 140, IPD: 20, Emergency: 18 },
    { day: '10 Aug', OPD: 210, IPD: 32, Emergency: 15 },
    { day: '11 Aug', OPD: 195, IPD: 30, Emergency: 9 },
    { day: '12 Aug', OPD: 230, IPD: 35, Emergency: 16 },
    { day: '13 Aug (Today)', OPD: 248, IPD: 38, Emergency: 12 }
  ];

  // Chart 2: Department Utilization
  const deptData = [
    { dept: 'Cardiology', patients: 186 },
    { dept: 'Orthopedics', patients: 142 },
    { dept: 'Neurology', patients: 98 },
    { dept: 'Pediatrics', patients: 120 },
    { dept: 'Gen Medicine', patients: 230 },
    { dept: 'Dermatology', patients: 85 },
    { dept: 'Gynecology', patients: 110 }
  ];

  // Chart 3: Bed Occupancy Donut Data
  const occupiedBedsCount = beds.filter(b => b.status === 'Occupied').length;
  const availableBedsCount = beds.filter(b => b.status === 'Available').length;
  const reservedBedsCount = beds.filter(b => b.status === 'Reserved').length;
  const maintenanceCount = beds.filter(b => b.status === 'Cleaning' || b.status === 'Maintenance').length;

  const bedDonutData = [
    { name: 'Occupied', value: occupiedBedsCount || 156, color: '#3b82f6' },
    { name: 'Available', value: availableBedsCount || 56, color: '#10b981' },
    { name: 'Reserved', value: reservedBedsCount || 18, color: '#8b5cf6' },
    { name: 'Maintenance', value: maintenanceCount || 20, color: '#f59e0b' }
  ];

  // Chart 4: Revenue Data
  const revenueData = [
    { label: 'Mon', Consultation: 45000, Diagnostics: 28000, Pharmacy: 32000, Admissions: 95000 },
    { label: 'Tue', Consultation: 52000, Diagnostics: 34000, Pharmacy: 38000, Admissions: 110000 },
    { label: 'Wed', Consultation: 48000, Diagnostics: 31000, Pharmacy: 36000, Admissions: 102000 },
    { label: 'Thu', Consultation: 61000, Diagnostics: 42000, Pharmacy: 45000, Admissions: 125000 },
    { label: 'Fri', Consultation: 58000, Diagnostics: 39000, Pharmacy: 41000, Admissions: 118000 },
    { label: 'Sat', Consultation: 72000, Diagnostics: 51000, Pharmacy: 54000, Admissions: 140000 },
    { label: 'Today', Consultation: 64000, Diagnostics: 48000, Pharmacy: 49000, Admissions: 132000 }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            Good morning, {currentUser.name}
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-800 font-normal">
              {currentUser.title}
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Here's what's happening across CityCare Hospital today • {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAiAssistantOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 text-xs font-semibold shadow-lg transition-colors"
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Health Intelligence AI</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid (8 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Today's Patients</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">1,248</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <TrendingUp className="w-3 h-3" /> +8.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">vs yesterday (1,151)</p>
        </div>

        {/* Card 2 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Appointments</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">{appointments.length + 182}</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <TrendingUp className="w-3 h-3" /> +12.2%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">42 checked-in currently</p>
        </div>

        {/* Card 3 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Admitted Patients</span>
            <div className="p-2 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
              <BedDouble className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">94</span>
            <span className="text-xs font-semibold text-amber-400 flex items-center gap-0.5 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              <TrendingDown className="w-3 h-3" /> -3.1%
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">12 discharges pending today</p>
        </div>

        {/* Card 4 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Available Beds</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
              <Grid className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">38</span>
            <span className="text-xs font-medium text-slate-500">out of 250</span>
          </div>
          <p className="text-[11px] text-emerald-600 mt-2">84.8% Occupancy Rate</p>
        </div>

        {/* Card 5 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Emergency Cases</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">{emergencyCases.length + 10}</span>
            <span className="text-xs font-semibold text-rose-400 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
              High Priority
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">2 Critical ST Elevation cases</p>
        </div>

        {/* Card 6 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Pending Lab Reports</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
              <FlaskConical className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">{labOrders.filter(l => l.status !== 'Completed').length + 24}</span>
            <span className="text-xs text-amber-700 font-medium">1 Stat Order</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">Avg turn-around: 42 mins</p>
        </div>

        {/* Card 7 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Outstanding Billing</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">₹4.82L</span>
            <span className="text-xs text-indigo-700 font-medium">18 Invoices</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">₹3.10L in TPA Insurance</p>
        </div>

        {/* Card 8 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-lg hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Staff On Duty</span>
            <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">142</span>
            <span className="text-xs font-semibold text-emerald-400">Shift Active</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">32 Doctors • 68 Nurses</p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Patient Volume Line Chart */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Patient Volume Trends</h3>
              <p className="text-xs text-slate-500">OPD vs IPD vs Emergency visits over last 7 days</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-300 border border-slate-300">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="OPD" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="IPD" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Emergency" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Department Utilization Bar Chart */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Department Utilization</h3>
              <p className="text-xs text-slate-500">Active consultations per specialty</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="dept" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="patients" fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Revenue Overview Area Chart */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Revenue Overview</h3>
              <p className="text-xs text-slate-500">Financial throughput by service category (INR ₹)</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200">
              {(['7d', '30d', '3m', '1y'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold uppercase transition-colors ${
                    timeRange === r ? 'bg-brand-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="Admissions" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="Consultation" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                <Area type="monotone" dataKey="Diagnostics" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="Pharmacy" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Bed Occupancy Donut Chart */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Bed Capacity Distribution</h3>
              <p className="text-xs text-slate-500">Total capacity: 250 Inpatient Beds</p>
            </div>
            <button
              onClick={() => setActivePage('beds')}
              className="text-xs text-brand-400 hover:underline flex items-center gap-1"
            >
              View Grid <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bedDonutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {bedDonutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Today's Operations & Active Emergency Triage Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments Table (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-400" />
              <h3 className="text-sm font-bold text-slate-900">Today's OPD Appointments</h3>
            </div>
            <button
              onClick={() => setActivePage('appointments')}
              className="text-xs text-brand-400 hover:underline flex items-center gap-1"
            >
              Manage Queue <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Doctor</th>
                  <th className="p-3">Dept</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-slate-800">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-semibold text-slate-900">
                      <button
                        onClick={() => { setSelectedPatientId(apt.patientId); setActivePage('patient_profile'); }}
                        className="hover:text-brand-600 text-left"
                      >
                        {apt.patientName}
                      </button>
                      <div className="text-[10px] text-slate-400 font-normal">ID: {apt.patientId}</div>
                    </td>
                    <td className="p-3">{apt.doctorName}</td>
                    <td className="p-3">{apt.department}</td>
                    <td className="p-3 font-mono text-brand-700">{apt.time}</td>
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
                          Consult
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Emergency Triage Status Panel (1 col) */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-rose-600 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-900">Emergency Status</h3>
            </div>
            <button
              onClick={() => setActivePage('emergency')}
              className="text-xs text-rose-400 hover:underline"
            >
              Trauma Hub →
            </button>
          </div>

          <div className="space-y-3">
            {emergencyCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">{caseItem.patientName}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    caseItem.severity === 'Critical' ? 'bg-rose-950 text-rose-700 border border-rose-800' :
                    caseItem.severity === 'High' ? 'bg-amber-950 text-amber-700 border border-amber-800' :
                    'bg-blue-950 text-blue-700 border border-blue-800'
                  }`}>
                    {caseItem.severity}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">{caseItem.chiefSymptom}</div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                  <span>{caseItem.assignedDoctorName}</span>
                  <span>Arrival: {caseItem.arrivalTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

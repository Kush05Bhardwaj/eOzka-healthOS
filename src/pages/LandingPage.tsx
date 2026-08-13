import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Activity,
  Users,
  FlaskConical,
  Pill,
  CreditCard,
  ArrowRight,
  Sparkles,
  Bot,
  Building2
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActivePage, switchRole } = useApp();

  return (
    <div className="min-h-screen bg-[#08111e] text-slate-100 flex flex-col justify-between selection:bg-brand-500 selection:text-white">
      {/* Top Navbar */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-slate-200 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-teal-400 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-brand-500/20">
            eÖ
          </div>
          <div>
            <div className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              eOzka <span className="text-brand-400 font-semibold text-xs px-2 py-0.5 rounded bg-brand-950 border border-brand-800">HealthOS</span>
            </div>
            <div className="text-[11px] text-slate-500">One hospital. One operational system.</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setActivePage('login')}
            className="text-xs font-semibold text-slate-300 hover:text-slate-900 px-4 py-2 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => { switchRole('admin'); setActivePage('dashboard'); }}
            className="text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-brand-600/30 transition-colors flex items-center gap-2"
          >
            <span>Launch Live Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-16 flex-1 flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-950/80 border border-brand-500/30 text-brand-700 text-xs font-medium mb-8">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>Connected healthcare operations for modern hospitals</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight">
          One hospital. <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-teal-300 to-blue-500">One operational system.</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          eOzka HealthOS unifies patient registration, OPD queues, clinical consultations, e-prescriptions, diagnostics, pharmacy, IPD bed grid, billing, and AI health intelligence into a single connected operational platform.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => { switchRole('admin'); setActivePage('dashboard'); }}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white text-sm font-bold shadow-xl shadow-brand-600/30 flex items-center gap-3 transition-all transform hover:-translate-y-0.5"
          >
            <span>Enter Enterprise Prototype</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActivePage('login')}
            className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-100 border border-slate-200 text-slate-200 text-sm font-semibold transition-colors"
          >
            Select Demo Persona
          </button>
        </div>

        {/* Operational Highlights Cards */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left w-full">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-brand-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-800/60 flex items-center justify-center text-blue-400 mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Patient Operations & Live Queue</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Unified patient registration, token queue management, check-in statuses, and instant medical timeline records.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-teal-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-950 border border-teal-800/60 flex items-center justify-center text-teal-400 mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Clinical Workspaces & E-Rx</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Dedicated doctor consultation screen with real-time vitals recording, chief complaints, e-prescriptions, and lab test ordering.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-amber-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-950 border border-amber-800/60 flex items-center justify-center text-amber-400 mb-4">
              <FlaskConical className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Diagnostics & Path Labs</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Sample tracking, automated result entry with reference ranges, critical value flagging, and PDF test report generation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-800/60 flex items-center justify-center text-purple-600 mb-4">
              <Pill className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Pharmacy & Inventory</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Prescription-linked medicine dispensing with real-time batch stock tracking, expiry alerts, and supplier reorder triggers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800/60 flex items-center justify-center text-emerald-400 mb-4">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">IPD Bed Grid & Billing</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Interactive ward floor bed matrix, discharge clearance checklist, itemized invoices, and instant UPI payment processing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-200 hover:border-sky-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-950 border border-sky-800/60 flex items-center justify-center text-sky-400 mb-4">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">eOzka Health Intelligence</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              AI operational assistant providing bed telemetry, department throughput analytics, and structured clinical summaries.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-slate-200 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-brand-400" />
          <span>CityCare Multispeciality Hospital • Gurugram, Haryana</span>
        </div>
        <div className="mt-2 sm:mt-0">
          <span>eOzka HealthOS Demonstration Prototype • Fictional Synthetic Data Only</span>
        </div>
      </footer>
    </div>
  );
};

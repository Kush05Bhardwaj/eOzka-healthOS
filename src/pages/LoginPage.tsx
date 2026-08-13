import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  ShieldCheck,
  Stethoscope,
  Users,
  FlaskConical,
  Pill,
  User,
  Shield,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Building2,
  Info
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { switchRole, setActivePage } = useApp();
  const [email, setEmail] = useState('admin@demo.eozka.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const demoRoles: { role: UserRole; title: string; subtitle: string; email: string; icon: React.ReactNode }[] = [
    { role: 'admin', title: 'Hospital Admin', subtitle: 'Dr. Arjun Mehta', email: 'admin@demo.eozka.com', icon: <Shield className="w-4 h-4 text-blue-400" /> },
    { role: 'doctor', title: 'Doctor', subtitle: 'Dr. Priya Rao (Cardiology)', email: 'doctor@demo.eozka.com', icon: <Stethoscope className="w-4 h-4 text-teal-400" /> },
    { role: 'nurse', title: 'Nurse', subtitle: 'Sister Sunita (ICU)', email: 'nurse@demo.eozka.com', icon: <Users className="w-4 h-4 text-purple-600" /> },
    { role: 'receptionist', title: 'Receptionist', subtitle: 'Rohan Gupta (Front Office)', email: 'reception@demo.eozka.com', icon: <User className="w-4 h-4 text-emerald-400" /> },
    { role: 'lab_staff', title: 'Laboratory', subtitle: 'Dr. Rajesh Nair (Pathology)', email: 'lab@demo.eozka.com', icon: <FlaskConical className="w-4 h-4 text-amber-400" /> },
    { role: 'pharmacist', title: 'Pharmacy', subtitle: 'Anjali Deshmukh (Dispensing)', email: 'pharmacy@demo.eozka.com', icon: <Pill className="w-4 h-4 text-sky-400" /> },
    { role: 'patient', title: 'Patient Portal', subtitle: 'Rahul Sharma (PT-001284)', email: 'patient@demo.eozka.com', icon: <User className="w-4 h-4 text-rose-400" /> },
    { role: 'super_admin', title: 'Super Admin', subtitle: 'Group Executive', email: 'superadmin@demo.eozka.com', icon: <ShieldCheck className="w-4 h-4 text-amber-700" /> }
  ];

  const handleSelectRole = (r: typeof demoRoles[0]) => {
    setEmail(r.email);
    switchRole(r.role);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePage('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#08111e] flex flex-col lg:flex-row items-stretch selection:bg-brand-500 selection:text-white">
      {/* Left Branding Side */}
      <div className="lg:w-1/2 p-8 lg:p-16 bg-gradient-to-br from-brand-950 via-[#0b1329] to-slate-950 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200">
        <div>
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActivePage('landing')}>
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

          <div className="mt-20 max-w-lg">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Healthcare operations, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-teal-300">connected.</span>
            </h2>
            <p className="mt-6 text-sm sm:text-base text-slate-400 leading-relaxed">
              Secure digital workspace connecting doctors, nurses, diagnostic laboratories, pharmacists, reception staff, and patients into a unified hospital ecosystem.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-brand-400" />
            <span>CityCare Multispeciality Hospital</span>
          </div>
          <span>v2.4 Enterprise Edition</span>
        </div>
      </div>

      {/* Right Login & Demo Role Card */}
      <div className="lg:w-1/2 p-6 sm:p-12 lg:p-16 flex flex-col justify-center bg-[#0b1329] overflow-y-auto">
        <div className="max-w-md mx-auto w-full space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Sign In to Your Workspace</h3>
            <p className="text-xs text-slate-400 mt-1">Enter your employee ID or select a demo persona below</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email / Employee ID</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@demo.eozka.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-900"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 bg-slate-50 text-brand-600 focus:ring-0"
                />
                <span>Remember me</span>
              </label>
              <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-brand-400 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-xl shadow-brand-600/30 transition-colors flex items-center justify-center gap-2"
            >
              <span>Sign In to Hospital OS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Persona Selectors */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-300 uppercase tracking-wider text-[10px]">1-Click Demo Environments</span>
              <span className="text-[10px] text-brand-400">Select any role below</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {demoRoles.map((r) => (
                <button
                  key={r.role}
                  onClick={() => handleSelectRole(r)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 hover:border-brand-500/50 text-left transition-all group"
                >
                  <div className="p-1.5 rounded-lg bg-white border border-slate-200 group-hover:scale-105 transition-transform">
                    {r.icon}
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-bold text-slate-900 group-hover:text-brand-600 transition-colors truncate">
                      {r.title}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">{r.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-[11px] text-slate-500">
              <Info className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <span>
                This prototype environment contains simulated healthcare data for demonstration purposes only.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

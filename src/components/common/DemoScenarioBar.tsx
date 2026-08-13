import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Play, RotateCcw, ChevronRight, ChevronLeft, Sparkles, X } from 'lucide-react';

export const DemoScenarioBar: React.FC = () => {
  const { demoStep, runDemoStep, resetDemoData } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const steps = [
    { num: 1, label: '1. Register Rahul Sharma (Reception)' },
    { num: 2, label: '2. Book Cardiology Appointment' },
    { num: 3, label: '3. Check-In Patient (OPD Queue Token C-024)' },
    { num: 4, label: '4. Start Doctor Consultation (Dr. Priya Rao)' },
    { num: 5, label: '5. Create E-Prescription' },
    { num: 6, label: '6. Order CBC & Lipid Profile Lab Tests' },
    { num: 7, label: '7. Process Sample & Complete Lab Results' },
    { num: 8, label: '8. Trigger Lab Report Notification' },
    { num: 9, label: '9. View Patient Portal (Rahul Sharma)' },
    { num: 10, label: '10. Dispense Medications (Pharmacy)' },
    { num: 11, label: '11. Generate Hospital Invoice' },
    { num: 12, label: '12. Process UPI Payment (Status: Paid)' },
    { num: 13, label: '13. Complete End-to-End Workflow' }
  ];

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 bg-slate-900 border border-slate-800 text-white text-xs px-3.5 py-2 rounded-full shadow-2xl hover:bg-slate-800 transition-all font-semibold"
      >
        <Sparkles className="w-4 h-4 text-brand-400 animate-spin" style={{ animationDuration: '8s' }} />
        <span>Demo Workflow ({demoStep > 0 ? `Step ${demoStep}/13` : 'Interactive'})</span>
      </button>
    );
  }

  const currentLabel = demoStep > 0 ? steps[demoStep - 1]?.label : 'Interactive 14-Step Patient Journey';

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-xl w-full bg-white/95 border border-slate-200 rounded-2xl shadow-2xl backdrop-blur-md p-3.5 text-slate-900 flex flex-col gap-2 transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-md bg-brand-50 text-brand-600 border border-brand-200">
            <Sparkles className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Guided Demo Scenario</span>
          <span className="text-xs text-brand-700 px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200 font-mono font-bold">
            {demoStep > 0 ? `Step ${demoStep} of 13` : 'Ready'}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={resetDemoData}
            title="Reset Demo Data"
            className="p-1 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-100 text-xs flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            onClick={() => setCollapsed(true)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="text-xs font-semibold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center justify-between">
        <span className="truncate">{currentLabel}</span>
        <span className="text-[10px] text-slate-500 shrink-0 ml-2 font-mono">Rahul Sharma (PT-2026-001284)</span>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          disabled={demoStep <= 1}
          onClick={() => runDemoStep(demoStep - 1)}
          className="p-1.5 rounded-lg bg-slate-100 border border-slate-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 text-xs text-slate-700 flex items-center"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => runDemoStep(demoStep < 13 ? demoStep + 1 : 1)}
          className="flex-1 py-1.5 px-3 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{demoStep === 0 ? 'Start Step 1 (Register Rahul Sharma)' : demoStep === 13 ? 'Restart Demo' : `Run Step ${demoStep + 1}`}</span>
          <ChevronRight className="w-4 h-4 ml-auto" />
        </button>
      </div>
    </div>
  );
};

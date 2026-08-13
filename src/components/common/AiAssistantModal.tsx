import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Send, Sparkles, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const AiAssistantModal: React.FC = () => {
  const { isAiAssistantOpen, setIsAiAssistantOpen, beds, patients, appointments } = useApp();
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: "Hello, I am eOzka Health Intelligence — your operational & clinical administrative decision support assistant. How can I help you analyze CityCare Multispeciality Hospital's workflow today?"
    }
  ]);
  const [input, setInput] = useState('');

  if (!isAiAssistantOpen) return null;

  const quickQueries = [
    'How many beds are available in Cardiology?',
    'Which department has the highest OPD volume this week?',
    'Summarize patient Rahul Sharma (PT-2026-001284)'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: query }];
    setMessages(newMsgs);
    if (!textToSend) setInput('');

    // Generate response based on live state
    setTimeout(() => {
      let reply = "I have analyzed the current hospital dataset.";
      if (query.toLowerCase().includes('bed')) {
        const availCardio = beds.filter(b => b.department === 'Cardiology' && b.status === 'Available').length;
        const totalAvail = beds.filter(b => b.status === 'Available').length;
        reply = `Cardiology currently has ${availCardio} available beds across Ward A & B. Overall, CityCare Hospital has ${totalAvail} available beds out of 250 total capacity.`;
      } else if (query.toLowerCase().includes('opd') || query.toLowerCase().includes('volume')) {
        reply = `General Medicine currently leads OPD volume with 428 visits this week, followed by Cardiology (312 visits) and Orthopedics (245 visits).`;
      } else if (query.toLowerCase().includes('rahul') || query.toLowerCase().includes('summary')) {
        const pt = patients.find(p => p.patientId === 'PT-2026-001284');
        reply = `Structured Summary for ${pt?.name || 'Rahul Sharma'} (${pt?.patientId}):\n• Age/Gender: 42 M | Blood Group: B+\n• Vitals: BP 128/82 | Heart Rate: 74 bpm | SpO2: 99%\n• Active Consultation: Cardiology under Dr. Priya Rao\n• Recent Orders: CBC Lab Test & E-Prescription issued.`;
      } else {
        reply = `According to CityCare HealthOS telemetry, operational efficiency is operating at 94.2% today with 186 appointments scheduled and 12 active emergency cases handled.`;
      }

      setMessages(prev => [...prev, { sender: 'assistant', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-purple-200 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col h-[600px]">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-purple-50 via-white to-slate-50 border-b border-purple-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-100 border border-purple-200 text-purple-700">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                eOzka Health Intelligence
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold border border-purple-200">
                  Demo AI
                </span>
              </h3>
              <p className="text-xs text-slate-500">Clinical Decision Support & Operational Assistant</p>
            </div>
          </div>
          <button
            onClick={() => setIsAiAssistantOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Disclaimer Bar */}
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-start gap-2 text-[11px] text-amber-800">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            <strong>Clinical Disclaimer:</strong> Demonstration feature only. AI suggestions do not replace clinical judgment. Final medical decisions remain with qualified healthcare professionals.
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-brand-600 text-white rounded-br-none shadow-md font-medium'
                    : 'bg-white text-slate-900 border border-slate-200 rounded-bl-none shadow-xs'
                }`}
              >
                {m.sender === 'assistant' && (
                  <div className="flex items-center gap-1.5 text-[10px] text-purple-700 font-extrabold mb-1">
                    <Sparkles className="w-3 h-3" /> eOzka AI Assistant
                  </div>
                )}
                <p className="whitespace-pre-line">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-2 overflow-x-auto">
          {quickQueries.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="text-[11px] text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200 font-medium whitespace-nowrap shrink-0 transition-colors shadow-xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI about hospital metrics, bed capacity, patient summaries..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500"
          />
          <button
            onClick={() => handleSend()}
            className="p-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white transition-colors shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

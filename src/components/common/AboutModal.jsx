import React from 'react';
import { Modal } from './Modal';
import { Building2, CheckCircle2, ShieldCheck, Layers, Cpu, FileText } from 'lucide-react';

export const AboutModal = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="About the CPMS Prototype"
      subtitle="North Valley University - Request for Proposal (RFP) Demonstration"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-xl p-5 shadow-sm border border-blue-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600/30 rounded-xl text-blue-300 border border-blue-400/20">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">North Valley University (NVU)</h4>
              <p className="text-xs text-blue-200">Campus Parking Management Information System (CPMS)</p>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-blue-800/40 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="bg-blue-900/80 text-blue-200 px-3 py-1 rounded-md border border-blue-700/50">
              Implementation Phase 1: Digital Parking Operations & Availability Management
            </span>
            <span className="bg-amber-900/60 text-amber-200 px-3 py-1 rounded-md border border-amber-700/50">
              Prototype / Academic Demonstration
            </span>
          </div>
        </div>

        {/* Purpose */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
          <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-blue-600" />
            Project Purpose & Objective
          </h5>
          <p className="text-sm text-slate-700 leading-relaxed">
            To improve campus parking visibility, operational efficiency, parking compliance, and user experience through a centralized digital parking management platform designed specifically for NVU's students, faculty, staff, visitors, and security personnel.
          </p>
        </div>

        {/* Key Benefits */}
        <div>
          <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Key System Benefits (RFP Response Highlights)
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              "Centralized parking information",
              "Improved real-time parking visibility",
              "Reduced manual processes & paper forms",
              "Better parking capacity utilization",
              "Improved campus compliance & enforcement",
              "Faster administrative decision-making",
              "Elevated user experience for visitors & staff",
              "Data-driven analytics & reporting"
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 font-medium shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-slate-400" /> React + Vite + Tailwind CSS + Recharts
          </span>
          <span>Aug 2026 Academic Release</span>
        </div>
      </div>
    </Modal>
  );
};

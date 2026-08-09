import React from 'react';
import { Clock, Building2, ShieldCheck } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { NvuLogo } from '../common/NvuLogo';

export const Footer = () => {
  const { facilities } = useParking();
  const operationalCount = facilities.filter(f => f.status === 'Operational').length;

  return (
    <footer className="mt-8 border-t border-slate-200/80 bg-white/80 backdrop-blur-md py-4 px-4 sm:px-6 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        {/* LEFT: Branding & Operational Status */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <div className="flex items-center gap-2">
            <NvuLogo className="w-5 h-5" />
            <span className="text-slate-900 font-extrabold tracking-tight">NVU CPMS</span>
          </div>
          <span className="hidden sm:inline text-slate-300">•</span>
          <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>All Systems Operational</span>
          </div>
        </div>

        {/* CENTER / RIGHT: Key Metrics & Timestamps */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Updated 2m ago</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>Facilities: <strong className="text-slate-800">{operationalCount}/{facilities.length} Active</strong></span>
          </div>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="text-[10px] text-slate-400 font-semibold block w-full sm:w-auto mt-1 sm:mt-0">
            © 2026 North Valley University
          </span>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { ShieldCheck, Clock, Building2 } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const Footer = () => {
  const { facilities } = useParking();
  const operationalCount = facilities.filter(f => f.status === 'Operational').length;

  return (
    <footer className="mt-8 border-t border-slate-200/80 bg-white/70 backdrop-blur-xs py-3.5 px-4 sm:px-6 text-xs text-slate-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        {/* LEFT: System Operational */}
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-800 font-semibold">Campus Parking Management Information System</span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            System Operational
          </span>
        </div>

        {/* CENTER / RIGHT METRICS */}
        <div className="flex items-center gap-4 text-[11px] font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Data last updated: 2 minutes ago</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span>Campus Facilities: <strong className="text-slate-800">{operationalCount} / {facilities.length} Operational</strong></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

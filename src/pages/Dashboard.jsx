import React from 'react';
import { KpiCards } from '../components/dashboard/KpiCards';
import { AvailabilitySummary } from '../components/dashboard/AvailabilitySummary';
import { MiniCampusMap } from '../components/dashboard/MiniCampusMap';
import { QuickActions } from '../components/dashboard/QuickActions';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { useParking } from '../context/ParkingContext';

export const Dashboard = () => {
  const { openModal } = useParking();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Campus Parking Overview</h1>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              System Operational
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Monitor parking operations, capacity, permits, reservations and violations across NVU campus.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 border border-slate-700/60">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span>August 9, 2026</span>
          </div>
          <button
            onClick={() => openModal('about')}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>About RFP Prototype</span>
          </button>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <QuickActions />

      {/* KPI CARDS */}
      <KpiCards />

      {/* PROMINENT AVAILABILITY SECTION (MAIN BUSINESS PROBLEM) */}
      <AvailabilitySummary />

      {/* MAP & RECENT ACTIVITY DUAL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MiniCampusMap />
        <RecentActivity />
      </div>
    </div>
  );
};

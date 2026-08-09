import React from 'react';
import { KpiCards } from '../components/dashboard/KpiCards';
import { AvailabilitySummary } from '../components/dashboard/AvailabilitySummary';
import { MiniCampusMap } from '../components/dashboard/MiniCampusMap';
import { QuickActions } from '../components/dashboard/QuickActions';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { Calendar, ShieldCheck } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-4 sm:p-6 rounded-2xl border border-slate-800/80 shadow-xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight">Campus Parking Overview</h1>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              System Operational
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
            Monitor parking operations, capacity, permits, and reservations across NVU campus.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
          <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-semibold text-slate-200 border border-slate-700/60">
            <Calendar className="w-3.5 h-3.5 text-blue-400" />
            <span>August 9, 2026</span>
          </div>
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

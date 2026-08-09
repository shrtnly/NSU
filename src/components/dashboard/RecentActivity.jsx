import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { Clock, Shield, UserCheck, AlertTriangle, CalendarDays, AlertCircle, Cpu } from 'lucide-react';

export const RecentActivity = () => {
  const { activities } = useParking();

  const getIcon = (type) => {
    switch (type) {
      case 'permit': return <Shield className="w-3.5 h-3.5 text-blue-600" />;
      case 'visitor': return <UserCheck className="w-3.5 h-3.5 text-amber-600" />;
      case 'violation': return <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />;
      case 'reservation': return <CalendarDays className="w-3.5 h-3.5 text-indigo-600" />;
      case 'warning': return <AlertCircle className="w-3.5 h-3.5 text-amber-600" />;
      default: return <Cpu className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">Recent Activity Timeline</h3>
          </div>
          <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400">Live Stream</span>
        </div>

        <div className="mt-4 relative pl-4 space-y-3.5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {activities.slice(0, 6).map((act) => (
            <div key={act.id} className="relative flex items-start gap-3 text-xs">
              <div className="absolute -left-4 top-0.5 w-4 h-4 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center">
                {getIcon(act.type)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-slate-900 truncate">{act.title}</span>
                  <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium shrink-0 ml-1">{act.time}</span>
                </div>
                <p className="text-slate-600 mt-0.5 leading-relaxed text-[11px] sm:text-xs">{act.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

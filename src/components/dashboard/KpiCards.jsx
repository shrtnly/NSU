import React from 'react';
import { useParking } from '../../context/ParkingContext';
import {
  ParkingSquare,
  Car,
  CheckCircle2,
  Percent,
  ShieldCheck,
  CalendarDays,
  AlertTriangle,
  UserCheck,
  TrendingDown,
  TrendingUp
} from 'lucide-react';

export const KpiCards = () => {
  const {
    totalCapacity,
    totalOccupied,
    totalAvailable,
    overallOccupancyRate,
    activePermitsCount,
    todayReservationsCount,
    activeViolationsCount,
    activeVisitorsCount
  } = useParking();

  const kpis = [
    {
      id: 'total-spaces',
      label: 'Total Parking Spaces',
      value: totalCapacity.toLocaleString(),
      subtext: 'Across 6 campus facilities',
      icon: ParkingSquare,
      color: 'bg-blue-500/10 text-blue-600 border-blue-200'
    },
    {
      id: 'occupied-spaces',
      label: 'Occupied Spaces',
      value: totalOccupied.toLocaleString(),
      subtext: 'Real-time vehicle sensors',
      icon: Car,
      color: 'bg-slate-500/10 text-slate-700 border-slate-200'
    },
    {
      id: 'available-spaces',
      label: 'Available Spaces',
      value: totalAvailable.toLocaleString(),
      subtext: '↓ 8.4% from yesterday',
      trend: 'down',
      icon: CheckCircle2,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200'
    },
    {
      id: 'occupancy-rate',
      label: 'Occupancy Rate',
      value: `${overallOccupancyRate}%`,
      subtext: 'Optimal operational load',
      icon: Percent,
      color: 'bg-indigo-500/10 text-indigo-600 border-indigo-200'
    },
    {
      id: 'active-permits',
      label: 'Active Permits',
      value: activePermitsCount.toLocaleString(),
      subtext: 'Students, Faculty & Staff',
      icon: ShieldCheck,
      color: 'bg-sky-500/10 text-sky-600 border-sky-200'
    },
    {
      id: 'today-reservations',
      label: "Today's Reservations",
      value: todayReservationsCount.toLocaleString(),
      subtext: '↑ 12% booked in advance',
      trend: 'up',
      icon: CalendarDays,
      color: 'bg-teal-500/10 text-teal-600 border-teal-200'
    },
    {
      id: 'active-violations',
      label: 'Active Violations',
      value: activeViolationsCount.toLocaleString(),
      subtext: 'Pending resolution or review',
      icon: AlertTriangle,
      color: 'bg-rose-500/10 text-rose-600 border-rose-200'
    },
    {
      id: 'visitor-passes',
      label: 'Visitor Passes Today',
      value: activeVisitorsCount.toLocaleString(),
      subtext: 'Checked-in & expected',
      icon: UserCheck,
      color: 'bg-amber-500/10 text-amber-600 border-amber-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map(kpi => {
        const Icon = kpi.icon;
        return (
          <div
            key={kpi.id}
            className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <div className={`p-2.5 rounded-xl border ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {kpi.value}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                {kpi.trend === 'down' && <TrendingDown className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                {kpi.trend === 'up' && <TrendingUp className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                <span className="truncate">{kpi.subtext}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

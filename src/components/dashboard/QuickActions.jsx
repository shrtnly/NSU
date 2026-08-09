import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { Shield, CalendarDays, UserCheck, AlertTriangle, Truck, BarChart3, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const QuickActions = () => {
  const { openModal } = useParking();
  const navigate = useNavigate();

  const actions = [
    { label: 'Issue Parking Permit', icon: Shield, modal: 'permit', color: 'hover:border-blue-500 hover:bg-blue-50/50 text-blue-700' },
    { label: 'Make Reservation', icon: CalendarDays, modal: 'reservation', color: 'hover:border-indigo-500 hover:bg-indigo-50/50 text-indigo-700' },
    { label: 'Register Visitor', icon: UserCheck, modal: 'visitor', color: 'hover:border-amber-500 hover:bg-amber-50/50 text-amber-700' },
    { label: 'Record Violation', icon: AlertTriangle, modal: 'violation', color: 'hover:border-rose-500 hover:bg-rose-50/50 text-rose-700' },
    { label: 'Grant Service Access', icon: Truck, modal: 'service', color: 'hover:border-emerald-500 hover:bg-emerald-50/50 text-emerald-700' },
    { label: 'View Reports', icon: BarChart3, path: '/reports', color: 'hover:border-sky-500 hover:bg-sky-50/50 text-sky-700' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
        <PlusCircle className="w-5 h-5 text-blue-600" />
        <h3 className="text-sm font-bold text-slate-900">Dashboard Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {actions.map((act, i) => {
          const Icon = act.icon;
          return (
            <button
              key={i}
              onClick={() => act.path ? navigate(act.path) : openModal(act.modal)}
              className={`p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-left transition-all duration-200 flex flex-col justify-between hover:shadow-sm ${act.color}`}
            >
              <div className="p-2 rounded-lg bg-white border border-slate-200/60 inline-block w-fit mb-2 shadow-2xs">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-800 leading-snug">{act.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

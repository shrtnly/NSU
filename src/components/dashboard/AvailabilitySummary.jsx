import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { Building2, ArrowRight, PlusCircle, LogIn, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AvailabilitySummary = () => {
  const { facilities, openModal, simulateEntry, simulateExit } = useParking();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">Real-Time Parking Availability</h3>
            <span className="bg-blue-50 text-blue-700 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-blue-200">
              Live Feed
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
            Live occupancy and free space monitor across campus parking zones.
          </p>
        </div>
        <button
          onClick={() => navigate('/availability')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
        >
          <span>View Interactive Map</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {facilities.map(facility => {
          const occupancyRate = ((facility.occupied / facility.capacity) * 100).toFixed(1);
          const numericRate = parseFloat(occupancyRate);

          // Color logic: <70% green, 70-85% yellow, >85% red
          const barColor = numericRate > 85
            ? 'bg-rose-500'
            : numericRate >= 70
            ? 'bg-amber-500'
            : 'bg-emerald-500';

          const badgeBg = numericRate > 85
            ? 'bg-rose-50 text-rose-700 border-rose-200'
            : numericRate >= 70
            ? 'bg-amber-50 text-amber-700 border-amber-200'
            : 'bg-emerald-50 text-emerald-700 border-emerald-200';

          return (
            <div
              key={facility.id}
              className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/40 hover:bg-white hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{facility.name}</h4>
                    <span className="text-xs text-slate-500 font-medium">{facility.code} • {facility.type} Zone</span>
                  </div>
                  <span className={`px-2 py-0.5 text-[11px] font-bold rounded-md border shrink-0 ${badgeBg}`}>
                    {occupancyRate}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-600">{facility.occupied} / {facility.capacity} occupied</span>
                    <span className={numericRate > 85 ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                      {facility.available} free
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${occupancyRate}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 bg-white border border-slate-200/80 px-2 py-1 rounded-lg">
                  <button
                    onClick={() => simulateEntry(facility.id)}
                    title="Simulate vehicle entry (+1)"
                    className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>+1</span>
                  </button>
                  <span className="text-slate-300">|</span>
                  <button
                    onClick={() => simulateExit(facility.id)}
                    title="Simulate vehicle exit (-1)"
                    className="flex items-center gap-1 text-[11px] font-bold text-rose-700 hover:text-rose-800 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>-1</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => navigate('/availability')}
                    className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold transition-colors"
                  >
                    View Map
                  </button>
                  <button
                    onClick={() => openModal('reservation')}
                    className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

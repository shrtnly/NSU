import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { PieChart, MapPin, LogIn, LogOut, CheckCircle2, AlertTriangle, Shield, Compass, Sparkles } from 'lucide-react';

export const Availability = () => {
  const { facilities, openModal, simulateEntry, simulateExit } = useParking();
  const [selectedZone, setSelectedZone] = useState(null);

  const zones = [
    { code: 'P-A', name: 'Student Lot A', type: 'Student', top: '15%', left: '10%', width: '38%', height: '32%', desc: 'Primary student parking adjacent to Science Complex.' },
    { code: 'P-B', name: 'Faculty Lot B', type: 'Faculty', top: '15%', left: '54%', width: '36%', height: '32%', desc: 'Gated faculty zone near Administrative Quad.' },
    { code: 'P-C', name: 'Visitor Lot C', type: 'Visitor', top: '55%', left: '10%', width: '25%', height: '32%', desc: 'Main gate timed visitor parking with validation kiosk.' },
    { code: 'P-D', name: 'North Parking Garage', type: 'Mixed', top: '55%', left: '40%', width: '26%', height: '32%', desc: '4-level covered garage structure with EV chargers.' },
    { code: 'P-E', name: 'South Parking Garage', type: 'Mixed', top: '55%', left: '71%', width: '22%', height: '32%', desc: 'Multi-level garage structure near Athletic Center.' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Real-Time Parking Availability</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Live campus parking occupancy monitoring, space availability indicators, and interactive zone map.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-lg border border-emerald-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Live Sensor Simulation
          </span>
        </div>
      </div>

      {/* FULL CAMPUS MAP ILLUSTRATED DISPLAY */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Interactive Campus Parking Map</h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Click any zone to view details or simulate activity</span>
        </div>

        <div className="relative w-full h-80 sm:h-96 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 p-4 sm:p-6 shadow-2xl">
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

          {/* Central NVU Landmark */}
          <div className="absolute top-[38%] left-[45%] w-32 h-16 -translate-x-1/2 -translate-y-1/2 bg-slate-900 border-2 border-blue-500/40 rounded-xl flex flex-col items-center justify-center text-white shadow-xl z-0">
            <span className="text-xs font-extrabold text-blue-300">NVU MAIN QUAD</span>
            <span className="text-[10px] text-slate-400">Academic Buildings</span>
          </div>

          {/* Interactive Zone Overlay Cards */}
          {zones.map((z) => {
            const fac = facilities.find(f => f.code === z.code) || facilities[0];
            const rate = ((fac.occupied / fac.capacity) * 100).toFixed(0);
            const numRate = parseFloat(rate);

            const zoneTheme = numRate > 85
              ? 'border-rose-500 bg-rose-950/70 text-rose-100 shadow-rose-950/50'
              : numRate >= 70
              ? 'border-amber-500 bg-amber-950/70 text-amber-100 shadow-amber-950/50'
              : 'border-emerald-500 bg-emerald-950/70 text-emerald-100 shadow-emerald-950/50';

            return (
              <div
                key={z.code}
                onClick={() => setSelectedZone(fac)}
                style={{ top: z.top, left: z.left, width: z.width, height: z.height }}
                className={`absolute border-2 rounded-2xl p-3 cursor-pointer transition-all duration-300 hover:scale-105 hover:z-20 backdrop-blur-md flex flex-col justify-between shadow-lg ${zoneTheme}`}
              >
                <div className="flex items-center justify-between text-xs font-black">
                  <span>{z.code}</span>
                  <span className="px-2 py-0.5 rounded bg-black/60 font-bold">{rate}% Occupied</span>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold truncate">{fac.name}</h4>
                  <p className="text-[10px] text-slate-300 font-semibold">{fac.available} available / {fac.capacity} total</p>
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span className="opacity-80">{fac.type} Zone</span>
                  <span className="underline hover:text-white">Select →</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* MAP LEGEND */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-emerald-500" /> Available (&lt;70% Occupancy)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-amber-500" /> Limited (70% - 85% Occupancy)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-rose-500" /> Full (&gt;85% Occupancy)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-3 h-3 rounded-full bg-blue-500" /> Restricted / Permit Required
            </span>
          </div>
        </div>
      </div>

      {/* DETAILED FACILITY CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {facilities.map((facility) => {
          const occupancyRate = ((facility.occupied / facility.capacity) * 100).toFixed(1);
          const numRate = parseFloat(occupancyRate);

          const barColor = numRate > 85 ? 'bg-rose-500' : numRate >= 70 ? 'bg-amber-500' : 'bg-emerald-500';
          const badgeBg = numRate > 85 ? 'bg-rose-50 text-rose-700 border-rose-200' : numRate >= 70 ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200';

          return (
            <div key={facility.id} className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{facility.name}</h3>
                    <span className="text-xs text-slate-500 font-medium">{facility.code} • {facility.location}</span>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${badgeBg}`}>
                    {occupancyRate}%
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600">Capacity: {facility.capacity} spaces</span>
                    <span className="text-slate-900">{facility.occupied} occupied</span>
                  </div>

                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${occupancyRate}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-bold text-emerald-700">{facility.available} spaces available</span>
                    <span className="text-slate-400 font-medium">{facility.hourlyRate}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {facility.features.map((feat, i) => (
                    <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => simulateEntry(facility.id)}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-bold transition-colors"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>+1 In</span>
                  </button>
                  <button
                    onClick={() => simulateExit(facility.id)}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-bold transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>-1 Out</span>
                  </button>
                </div>

                <button
                  onClick={() => openModal('reservation')}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors"
                >
                  Reserve Space
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

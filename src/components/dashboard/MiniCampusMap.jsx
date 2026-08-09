import React from 'react';
import { useParking } from '../../context/ParkingContext';
import { MapPin, Navigation, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const MiniCampusMap = () => {
  const { facilities, openModal } = useParking();
  const navigate = useNavigate();

  const getZoneFacility = (code) => facilities.find(f => f.code === code) || facilities[0];

  const zones = [
    { code: 'P-A', label: 'Student Parking', top: '15%', left: '12%', width: '38%', height: '32%', color: 'border-blue-400 bg-blue-500/10' },
    { code: 'P-B', label: 'Faculty Parking', top: '15%', left: '55%', width: '33%', height: '32%', color: 'border-indigo-400 bg-indigo-500/10' },
    { code: 'P-C', label: 'Visitor Parking', top: '55%', left: '12%', width: '25%', height: '32%', color: 'border-amber-400 bg-amber-500/10' },
    { code: 'P-D', label: 'North Garage', top: '55%', left: '42%', width: '25%', height: '32%', color: 'border-purple-400 bg-purple-500/10' },
    { code: 'P-E', label: 'South Garage', top: '55%', left: '72%', width: '20%', height: '32%', color: 'border-emerald-400 bg-emerald-500/10' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Campus Layout Map</h3>
              <p className="text-[11px] text-slate-500">Static Illustrated NVU Zone Availability</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/availability')}
            className="text-xs text-blue-600 font-bold hover:underline"
          >
            Full Map
          </button>
        </div>

        {/* ILLUSTRATED CANVAS */}
        <div className="relative mt-4 w-full h-64 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-4 shadow-inner">
          {/* Grid lines background */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Main University Building Centerpiece */}
          <div className="absolute top-[38%] left-[45%] w-24 h-12 -translate-x-1/2 -translate-y-1/2 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-300 shadow-md">
            NVU Quad
          </div>

          {/* Zones */}
          {zones.map(z => {
            const fac = getZoneFacility(z.code);
            const rate = ((fac.occupied / fac.capacity) * 100).toFixed(0);
            const isFull = rate > 85;
            const isLimited = rate >= 70 && rate <= 85;

            return (
              <div
                key={z.code}
                onClick={() => navigate('/availability')}
                style={{ top: z.top, left: z.left, width: z.width, height: z.height }}
                className={`absolute border-2 rounded-xl p-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:z-10 backdrop-blur-xs flex flex-col justify-between ${
                  isFull
                    ? 'border-rose-500 bg-rose-950/40 text-rose-200'
                    : isLimited
                    ? 'border-amber-500 bg-amber-950/40 text-amber-200'
                    : 'border-emerald-500 bg-emerald-950/40 text-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-extrabold">
                  <span>{z.code}</span>
                  <span className="px-1.5 py-0.2 rounded bg-black/40 text-[9px]">{rate}%</span>
                </div>
                <div className="text-[11px] font-bold truncate leading-tight">{z.label}</div>
                <div className="text-[10px] font-semibold opacity-90">{fac.available} free</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MAP LEGEND */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] text-slate-600 gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available (&lt;70%)
          </span>
          <span className="flex items-center gap-1 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Limited (70-85%)
          </span>
          <span className="flex items-center gap-1 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Full (&gt;85%)
          </span>
        </div>
      </div>
    </div>
  );
};

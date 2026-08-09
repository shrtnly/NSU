import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import { BarChart3, Download, Calendar, Filter, FileText, CheckCircle2 } from 'lucide-react';

export const Reports = () => {
  const { analyticsData, addToast } = useParking();
  const [timeRange, setTimeRange] = useState('7 Days');

  const handleExport = () => {
    addToast('Report Export Started', 'Downloading North_Valley_University_CPMS_Analytics_Report.csv...', 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Reports & Parking Analytics</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Data-driven insights into campus parking utilization, facility capacity trends, space reservations, and visitor traffic.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 text-xs font-semibold text-slate-700 shadow-xs overflow-x-auto max-w-full">
            {['Today', '7 Days', '30 Days', 'Custom'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  timeRange === range ? 'bg-blue-600 text-white shadow-xs' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* EXECUTIVE SUMMARY HIGHLIGHT CARD */}
      <div className="bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 text-white p-5 rounded-2xl shadow-md border border-blue-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-blue-300">Executive Summary • 7-Day Performance</span>
          <h3 className="text-base font-extrabold text-white">Peak Campus Parking Load Reached 85% on Wednesday</h3>
          <p className="text-xs text-slate-300">
            Student Lot A & Visitor Lot C experienced highest utilization rates between 10:00 AM and 01:00 PM.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl text-center border border-white/10">
            <span className="block text-[10px] text-blue-200 uppercase font-semibold">Avg Occupancy</span>
            <span className="text-lg font-black text-white">74.2%</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl text-center border border-white/10">
            <span className="block text-[10px] text-blue-200 uppercase font-semibold">Daily Visitors</span>
            <span className="text-lg font-black text-white">94 Avg</span>
          </div>
        </div>
      </div>

      {/* CHARTS GRID - 6 RECHARTS MODULES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CHART 1: OCCUPANCY TREND */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">7-Day Occupancy Trend (% Capacity)</h3>
              <p className="text-[11px] text-slate-500">Daily peak occupancy across key parking zones</p>
            </div>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Line Analytics</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData.occupancyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="Student" stroke="#2563eb" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Faculty" stroke="#0d9488" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Visitor" stroke="#d97706" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Garage" stroke="#4f46e5" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: OCCUPANCY BY FACILITY */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Occupancy vs Capacity by Facility</h3>
              <p className="text-[11px] text-slate-500">Comparing total spaces against currently occupied spaces</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Bar Analysis</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.occupancyByFacility}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="capacity" fill="#e2e8f0" radius={[6, 6, 0, 0]} name="Total Capacity" />
                <Bar dataKey="occupied" fill="#2563eb" radius={[6, 6, 0, 0]} name="Occupied Spaces" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 3: USER DISTRIBUTION */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Parking User Demographics</h3>
              <p className="text-[11px] text-slate-500">Breakdown of permit holders and active parkers</p>
            </div>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">Donut Breakdown</span>
          </div>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={analyticsData.userDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analyticsData.userDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 4: RESERVATIONS BY FACILITY */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Reservations by Facility</h3>
              <p className="text-[11px] text-slate-500">Distribution of advance parking bookings across zones</p>
            </div>
            <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">Booking Data</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.reservationsByFacility} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="facility" type="category" stroke="#94a3b8" fontSize={10} width={130} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#0d9488" radius={[0, 6, 6, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 5: DAILY VISITOR VOLUME */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Daily Visitor Check-In Volume</h3>
              <p className="text-[11px] text-slate-500">Hourly guest pass activity at Main Gate Visitor Lot C</p>
            </div>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Area Trend</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.dailyVisitorVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Area type="monotone" dataKey="count" stroke="#d97706" fill="#fef3c7" strokeWidth={2.5} name="Visitor Passes" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 6: PERMIT STATUS SUMMARY */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Permit Status Distribution</h3>
              <p className="text-[11px] text-slate-500">Active vs Expired vs Pending university permits</p>
            </div>
            <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">Permit Registry</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.permitStatusSummary}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="status" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Total Permits">
                  {analyticsData.permitStatusSummary.map((entry, index) => (
                    <Cell key={`cell-status-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

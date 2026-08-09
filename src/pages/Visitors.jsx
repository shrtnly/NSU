import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { UserCheck, Clock, CheckCircle2, AlertCircle, Plus, Search, Filter, LogOut } from 'lucide-react';

export const Visitors = () => {
  const { visitors, updateVisitorStatus, openModal } = useParking();
  const [search, setSearch] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const totalToday = visitors.length;
  const activeCount = visitors.filter(v => v.status === 'Active').length;
  const expectedCount = visitors.filter(v => v.status === 'Expected').length;
  const expiredCount = visitors.filter(v => v.status === 'Expired').length;

  const filteredVisitors = visitors.filter(v => {
    const matchesSearch = v.id.toLowerCase().includes(search.toLowerCase()) ||
                          v.visitorName.toLowerCase().includes(search.toLowerCase()) ||
                          v.hostEmployee.toLowerCase().includes(search.toLowerCase()) ||
                          v.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
                          v.purpose.toLowerCase().includes(search.toLowerCase());
    const matchesZone = zoneFilter === 'All' || v.parkingZone === zoneFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchesSearch && matchesZone && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Visitor Parking Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Register guest passes, validate official campus visitors, and monitor temporary visitor zone occupancy.
          </p>
        </div>
        <button
          onClick={() => openModal('visitor')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Register Visitor</span>
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Today's Visitors</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalToday}</div>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Active Visitor Passes</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{activeCount}</div>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Expected Visitors</span>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{expectedCount}</div>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Expired Passes</span>
            <div className="text-2xl font-extrabold text-rose-600 mt-1">{expiredCount}</div>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search visitor name, host employee, license plate or purpose..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Pass Statuses</option>
            <option value="Active">Active</option>
            <option value="Expected">Expected</option>
            <option value="Expired">Expired</option>
            <option value="Checked Out">Checked Out</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Visitor ID</th>
                <th className="py-3.5 px-4">Visitor Name</th>
                <th className="py-3.5 px-4">Host Employee</th>
                <th className="py-3.5 px-4">Purpose of Visit</th>
                <th className="py-3.5 px-4">Vehicle Number</th>
                <th className="py-3.5 px-4">Parking Zone</th>
                <th className="py-3.5 px-4">Arrival</th>
                <th className="py-3.5 px-4">Departure</th>
                <th className="py-3.5 px-4">Pass Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-8 text-center text-slate-400">
                    No visitor records match your search.
                  </td>
                </tr>
              ) : (
                filteredVisitors.map((vis) => (
                  <tr key={vis.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{vis.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{vis.visitorName}</td>
                    <td className="py-3.5 px-4 text-slate-700">{vis.hostEmployee}</td>
                    <td className="py-3.5 px-4 text-slate-600">{vis.purpose}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{vis.vehicleNumber}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{vis.parkingZone}</td>
                    <td className="py-3.5 px-4 text-slate-500">{vis.arrivalTime}</td>
                    <td className="py-3.5 px-4 text-slate-500">{vis.departureTime}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={vis.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {vis.status === 'Expected' && (
                          <button
                            onClick={() => updateVisitorStatus(vis.id, 'Active')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[11px]"
                          >
                            Check In
                          </button>
                        )}
                        {vis.status === 'Active' && (
                          <button
                            onClick={() => updateVisitorStatus(vis.id, 'Checked Out')}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] flex items-center gap-1"
                          >
                            <LogOut className="w-3 h-3" /> Check Out
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

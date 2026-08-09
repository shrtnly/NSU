import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { AlertTriangle, ShieldAlert, CheckCircle2, Clock, Plus, Search, Filter, DollarSign } from 'lucide-react';

export const Violations = () => {
  const { violations, updateViolationStatus, openModal } = useParking();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const totalCount = violations.length;
  const openCount = violations.filter(v => v.status === 'Open').length;
  const reviewCount = violations.filter(v => v.status === 'Under Review').length;
  const resolvedCount = violations.filter(v => v.status === 'Resolved' || v.status === 'Paid').length;

  const filteredViolations = violations.filter(v => {
    const matchesSearch = v.id.toLowerCase().includes(search.toLowerCase()) ||
                          v.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
                          v.location.toLowerCase().includes(search.toLowerCase()) ||
                          v.violationType.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || v.violationType === typeFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Parking Violation Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enforce campus parking regulations, process citation reviews, and track administrative fines.
          </p>
        </div>
        <button
          onClick={() => openModal('violation')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Record Violation</span>
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Total Violations</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalCount}</div>
          </div>
          <div className="p-3 bg-slate-100 text-slate-700 rounded-xl border border-slate-200">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Open Violations</span>
            <div className="text-2xl font-extrabold text-rose-600 mt-1">{openCount}</div>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Under Appeal / Review</span>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{reviewCount}</div>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500">Resolved / Paid</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{resolvedCount}</div>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
            <CheckCircle2 className="w-5 h-5" />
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
            placeholder="Search citation ID, license plate, location or violation type..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-rose-500"
          >
            <option value="All">All Violation Types</option>
            <option value="Unauthorized Parking">Unauthorized Parking</option>
            <option value="Expired Permit">Expired Permit</option>
            <option value="Wrong Zone">Wrong Zone</option>
            <option value="Blocking Access">Blocking Access</option>
            <option value="Reserved Space Violation">Reserved Space</option>
            <option value="Fire Lane Violation">Fire Lane</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-rose-500"
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Under Review">Under Review</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Violation ID</th>
                <th className="py-3.5 px-4">Vehicle Plate</th>
                <th className="py-3.5 px-4">Permit ID</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Violation Type</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Reported By</th>
                <th className="py-3.5 px-4">Fine</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredViolations.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-8 text-center text-slate-400">
                    No violation records found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredViolations.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-rose-700">{v.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">{v.vehicleNumber}</td>
                    <td className="py-3.5 px-4 text-slate-500">{v.permitId}</td>
                    <td className="py-3.5 px-4 text-slate-800 font-semibold">{v.location}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-100">
                        {v.violationType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{v.date}</td>
                    <td className="py-3.5 px-4 text-slate-700">{v.reportedBy}</td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">{v.fineAmount}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={v.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {v.status === 'Open' && (
                          <button
                            onClick={() => updateViolationStatus(v.id, 'Resolved')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[11px]"
                          >
                            Resolve
                          </button>
                        )}
                        {v.status === 'Under Review' && (
                          <button
                            onClick={() => updateViolationStatus(v.id, 'Resolved')}
                            className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded text-[11px]"
                          >
                            Approve Appeal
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

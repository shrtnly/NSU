import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { ShieldCheck, ShieldAlert, Clock, Plus, Search, Filter, RefreshCw, Power } from 'lucide-react';

export const Permits = () => {
  const { permits, updatePermitStatus, openModal } = useParking();
  const [search, setSearch] = useState('');
  const [userTypeFilter, setUserTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const activeCount = permits.filter(p => p.status === 'Active').length;
  const expiredCount = permits.filter(p => p.status === 'Expired').length;
  const pendingCount = permits.filter(p => p.status === 'Pending').length;
  const suspendedCount = permits.filter(p => p.status === 'Suspended').length;

  const filteredPermits = permits.filter(p => {
    const matchesSearch = p.id.toLowerCase().includes(search.toLowerCase()) ||
                          p.applicant.toLowerCase().includes(search.toLowerCase()) ||
                          p.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
                          p.zone.toLowerCase().includes(search.toLowerCase());
    const matchesUserType = userTypeFilter === 'All' || p.userType === userTypeFilter;
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesUserType && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Permit Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Issue, renew, suspend, and monitor campus parking permits for students, faculty, and university personnel.
          </p>
        </div>
        <button
          onClick={() => openModal('permit')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Issue Parking Permit</span>
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Active Permits</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{activeCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shrink-0">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Expired Permits</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{expiredCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 shrink-0">
            <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Pending Applications</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{pendingCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100 shrink-0">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Suspended / Held</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{suspendedCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-slate-100 text-slate-600 rounded-xl border border-slate-200 shrink-0">
            <Power className="w-4 h-4 sm:w-5 sm:h-5" />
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
            placeholder="Search permit ID, applicant name, license plate or zone..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={userTypeFilter}
            onChange={(e) => setUserTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All User Types</option>
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Staff">Staff</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[800px] text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 whitespace-nowrap">Permit ID</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Applicant</th>
                <th className="py-3.5 px-4 whitespace-nowrap">User Type</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Vehicle Number</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Vehicle Details</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Assigned Zone</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Issue Date</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Expiry Date</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredPermits.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-8 text-center text-slate-400">
                    No permit records match your query.
                  </td>
                </tr>
              ) : (
                filteredPermits.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{p.id}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">{p.applicant}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{p.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{p.userType}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{p.vehicleNumber}</td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{p.vehicleModel || p.vehicleType}</td>
                    <td className="py-3.5 px-4 text-slate-800 font-medium whitespace-nowrap">{p.zone}</td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{p.issueDate}</td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{p.expiryDate}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {p.status === 'Active' ? (
                          <button
                            onClick={() => updatePermitStatus(p.id, 'Suspended')}
                            className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Suspend
                          </button>
                        ) : p.status === 'Suspended' || p.status === 'Pending' ? (
                          <button
                            onClick={() => updatePermitStatus(p.id, 'Active')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Approve
                          </button>
                        ) : (
                          <button
                            onClick={() => updatePermitStatus(p.id, 'Active')}
                            className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded text-[11px] flex items-center gap-1 active:scale-95"
                          >
                            <RefreshCw className="w-3 h-3" /> Renew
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

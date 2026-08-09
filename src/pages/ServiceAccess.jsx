import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Truck, ShieldCheck, Wrench, Plus, Search, Filter, AlertTriangle } from 'lucide-react';

export const ServiceAccess = () => {
  const { serviceAccess, updateServiceStatus, openModal } = useParking();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const authorizedCount = serviceAccess.filter(s => s.status === 'Authorized').length;
  const expiredCount = serviceAccess.filter(s => s.status === 'Expired').length;
  const revokedCount = serviceAccess.filter(s => s.status === 'Revoked').length;

  const filteredService = serviceAccess.filter(s => {
    const matchesSearch = s.id.toLowerCase().includes(search.toLowerCase()) ||
                          s.company.toLowerCase().includes(search.toLowerCase()) ||
                          s.driver.toLowerCase().includes(search.toLowerCase()) ||
                          s.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
                          s.authorizedZone.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || s.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Service Vehicle Access Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Authorize special entry for university maintenance, emergency responders, utility contractors, and delivery vehicles.
          </p>
        </div>
        <button
          onClick={() => openModal('service')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Grant Special Access</span>
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Authorized Clearance</span>
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-0.5 sm:mt-1">{authorizedCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shrink-0">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Expired Clearances</span>
            <div className="text-xl sm:text-2xl font-extrabold text-amber-600 mt-0.5 sm:mt-1">{expiredCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100 shrink-0">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between col-span-2 sm:col-span-1">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Revoked Passes</span>
            <div className="text-xl sm:text-2xl font-extrabold text-rose-600 mt-0.5 sm:mt-1">{revokedCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 shrink-0">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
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
            placeholder="Search company, driver, vehicle plate or authorized zone..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Categories</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Security">Security</option>
            <option value="Emergency">Emergency</option>
            <option value="Delivery">Delivery</option>
            <option value="Contractor">Contractor</option>
            <option value="Utility">Utility</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Authorized">Authorized</option>
            <option value="Expired">Expired</option>
            <option value="Revoked">Revoked</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[800px] text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 whitespace-nowrap">Vehicle ID</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Company Name</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Driver Name</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Vehicle Number</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Category</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Access Type / Purpose</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Authorized Zone</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Validity Period</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredService.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-8 text-center text-slate-400">
                    No service access records match your query.
                  </td>
                </tr>
              ) : (
                filteredService.map((svc) => (
                  <tr key={svc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{svc.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{svc.company}</td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{svc.driver}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{svc.vehicleNumber}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {svc.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{svc.accessType}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">{svc.authorizedZone}</td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{svc.validFrom} to {svc.validUntil}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={svc.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {svc.status === 'Authorized' ? (
                          <button
                            onClick={() => updateServiceStatus(svc.id, 'Revoked')}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Revoke Access
                          </button>
                        ) : (
                          <button
                            onClick={() => updateServiceStatus(svc.id, 'Authorized')}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Grant Access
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

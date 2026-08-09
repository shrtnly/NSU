import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Building2, Search, Plus, Filter, ArrowUpDown, Power, LogIn, LogOut, CheckCircle2 } from 'lucide-react';

export const Facilities = () => {
  const { facilities, openModal, toggleFacilityStatus, simulateEntry, simulateExit } = useParking();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredFacilities = facilities.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                          f.code.toLowerCase().includes(search.toLowerCase()) ||
                          f.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || f.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Parking Facilities Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage North Valley University surface parking lots, multi-level garages and designated access zones.
          </p>
        </div>
        <button
          onClick={() => openModal('facility')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Facility</span>
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search facility name, zone code or location..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Types</option>
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Visitor">Visitor</option>
            <option value="Mixed">Mixed</option>
            <option value="Service">Service</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Operational">Operational</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[780px] text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 whitespace-nowrap">Facility ID</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Facility Name</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Type</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Location</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Capacity</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Occupied</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Available</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Occupancy %</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredFacilities.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-8 text-center text-slate-400">
                    No parking facilities match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredFacilities.map((f) => {
                  const rate = ((f.occupied / f.capacity) * 100).toFixed(1);
                  const numRate = parseFloat(rate);

                  return (
                    <tr key={f.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{f.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{f.name}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{f.code} • {f.hourlyRate}</div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                          {f.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">{f.location}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-slate-900 whitespace-nowrap">{f.capacity}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-slate-700 whitespace-nowrap">{f.occupied}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-emerald-600 whitespace-nowrap">{f.available}</td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                          numRate > 85 ? 'bg-rose-100 text-rose-700' : numRate >= 70 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {rate}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={f.status} />
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => simulateEntry(f.id)}
                            title="Simulate Entry (+1)"
                            className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors active:scale-95"
                          >
                            <LogIn className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => simulateExit(f.id)}
                            title="Simulate Exit (-1)"
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors active:scale-95"
                          >
                            <LogOut className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleFacilityStatus(f.id)}
                            title="Toggle Status (Operational/Maintenance)"
                            className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors active:scale-95"
                          >
                            <Power className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

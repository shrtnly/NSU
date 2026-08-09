import React, { useState } from 'react';
import { useParking } from '../context/ParkingContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { CalendarDays, Clock, Plus, Search, Filter, CheckCircle2, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export const Reservations = () => {
  const { reservations, updateReservationStatus, openModal, facilities } = useParking();
  const [search, setSearch] = useState('');
  const [facilityFilter, setFacilityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const confirmedCount = reservations.filter(r => r.status === 'Confirmed').length;
  const pendingCount = reservations.filter(r => r.status === 'Pending').length;
  const completedCount = reservations.filter(r => r.status === 'Completed').length;
  const cancelledCount = reservations.filter(r => r.status === 'Cancelled').length;

  const filteredReservations = reservations.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(search.toLowerCase()) ||
                          r.user.toLowerCase().includes(search.toLowerCase()) ||
                          r.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
                          r.facility.toLowerCase().includes(search.toLowerCase());
    const matchesFacility = facilityFilter === 'All' || r.facility === facilityFilter;
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesFacility && matchesStatus;
  });

  const hours = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Reservation Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Book, manage, and monitor advance parking space reservations across North Valley University facilities.
          </p>
        </div>
        <button
          onClick={() => openModal('reservation')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Make Reservation</span>
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Confirmed</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{confirmedCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shrink-0">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Pending</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{pendingCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100 shrink-0">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Completed</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{completedCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100 shrink-0">
            <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500">Cancelled</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5 sm:mt-1">{cancelledCount}</div>
          </div>
          <div className="p-2 sm:p-3 bg-slate-100 text-slate-600 rounded-xl border border-slate-200 shrink-0">
            <XCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>
      </div>

      {/* VISUAL HOURLY CALENDAR GRID SECTION */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Today's Hourly Schedule Grid</h3>
            <p className="text-xs text-slate-500 mt-0.5">Visual allocation of parking slots throughout the day</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
            <CalendarDays className="w-4 h-4 text-blue-600" />
            <span>Sunday, August 9, 2026</span>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-11 text-xs font-bold text-slate-600 border-b border-slate-200 pb-2 text-center">
              <div className="text-left font-bold text-slate-900">Facility</div>
              {hours.map((h, i) => (
                <div key={i}>{h}</div>
              ))}
            </div>
            <div className="divide-y divide-slate-100">
              {facilities.map(f => (
                <div key={f.id} className="grid grid-cols-11 py-3 text-xs items-center text-center">
                  <div className="text-left font-bold text-slate-800 pr-2 truncate">{f.name}</div>
                  {hours.map((_, i) => {
                    const isBusy = (i + f.capacity) % 3 === 0;
                    const isPeak = (i + f.capacity) % 5 === 0;
                    return (
                      <div key={i} className="px-1">
                        <div className={`h-7 rounded-lg flex items-center justify-center font-bold text-[10px] ${
                          isPeak
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : isBusy
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        }`}>
                          {isPeak ? '92%' : isBusy ? '78%' : '45%'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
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
            placeholder="Search reservation ID, user, vehicle or facility..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={facilityFilter}
            onChange={(e) => setFacilityFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Facilities</option>
            {facilities.map(f => (
              <option key={f.id} value={f.name}>{f.name}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[780px] text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 whitespace-nowrap">Reservation ID</th>
                <th className="py-3.5 px-4 whitespace-nowrap">User</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Type</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Facility / Spot</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Date</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Time Window</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Vehicle</th>
                <th className="py-3.5 px-4 whitespace-nowrap">Status</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredReservations.length === 0 ? (
                <tr>
                  <td colSpan="9" className="py-8 text-center text-slate-400">
                    No reservations found.
                  </td>
                </tr>
              ) : (
                filteredReservations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{r.id}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{r.user}</td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{r.userType}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">{r.facility}</div>
                      <div className="text-[10px] text-blue-600 font-semibold">Spot Code: {r.spotCode}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{r.date}</td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium whitespace-nowrap">{r.startTime} - {r.endTime}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{r.vehicleNumber}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {r.status === 'Confirmed' && (
                          <button
                            onClick={() => updateReservationStatus(r.id, 'Cancelled')}
                            className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Cancel
                          </button>
                        )}
                        {r.status === 'Pending' && (
                          <button
                            onClick={() => updateReservationStatus(r.id, 'Confirmed')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded text-[11px] active:scale-95"
                          >
                            Approve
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
